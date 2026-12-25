-- Kampung Jeda, fase 2 (daring, opsional). Permainan tetap berjalan penuh tanpa ini.
-- Aturan: jurnal hanya disimpan sebagai sandi; tidak ada tabel untuk hari berat, pemicu, atau dorongan.
create table profil (
  id uuid primary key references auth.users(id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 20),
  kode text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
  dibuat timestamptz not null default now()
);
create table cadangan (
  pemilik uuid primary key default auth.uid() references profil(id) on delete cascade,
  isi jsonb not null check (pg_column_size(isi) < 65536),
  diubah timestamptz not null default now()
);
create table jurnal (
  id uuid primary key default gen_random_uuid(),
  pemilik uuid not null default auth.uid() references profil(id) on delete cascade,
  iv text not null check (char_length(iv) = 16),
  isi text not null check (char_length(isi) between 24 and 16000),
  dibuat timestamptz not null default now()
);
create index on jurnal (pemilik);
create table kawan (
  id uuid primary key default gen_random_uuid(),
  peminta uuid not null references profil(id) on delete cascade,
  penerima uuid not null references profil(id) on delete cascade,
  status text not null default 'menunggu' check (status in ('menunggu','aktif')),
  dibuat timestamptz not null default now(),
  check (peminta <> penerima)
);
create unique index satu_pasang on kawan (least(peminta, penerima), greatest(peminta, penerima));
create table kabar_kawan (
  kawan uuid not null references kawan(id) on delete cascade,
  pengirim uuid not null references profil(id) on delete cascade,
  hari date not null, teks text not null check (char_length(teks) between 1 and 200),
  primary key (kawan, pengirim, hari)            -- satu kabar per hari
);
create table usulan (
  id uuid primary key default gen_random_uuid(),
  pengusul uuid not null references profil(id) on delete cascade,
  jenis text not null check (jenis in ('waduk','hutan_hulu','jadwal_air')),
  tutup timestamptz not null default now() + interval '3 days',
  dibuat timestamptz not null default now()
);
create table suara (
  usulan uuid not null references usulan(id) on delete cascade,
  pemilih uuid not null references profil(id) on delete cascade,
  setuju boolean not null, primary key (usulan, pemilih)
);

alter table profil enable row level security;   alter table cadangan enable row level security;
alter table jurnal enable row level security;   alter table kawan enable row level security;
alter table kabar_kawan enable row level security; alter table usulan enable row level security;
alter table suara enable row level security;

revoke all on profil, cadangan, jurnal, kawan, kabar_kawan, usulan, suara from anon, authenticated;
grant select, delete on profil to authenticated;  grant insert (id, nama), update (nama) on profil to authenticated;
grant select, insert, update, delete on cadangan to authenticated;
grant select, insert, delete on jurnal to authenticated;
grant select, delete on kawan to authenticated;
grant select on kabar_kawan, usulan, suara to authenticated;

create policy p_profil on profil for all to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy p_cadangan on cadangan for all to authenticated using (pemilik = (select auth.uid())) with check (pemilik = (select auth.uid()));
create policy p_jurnal on jurnal for all to authenticated using (pemilik = (select auth.uid())) with check (pemilik = (select auth.uid()));
create policy p_kawan_baca on kawan for select to authenticated using ((select auth.uid()) in (peminta, penerima));
create policy p_kawan_putus on kawan for delete to authenticated using ((select auth.uid()) in (peminta, penerima));
create policy p_kabar on kabar_kawan for select to authenticated using (exists (select 1 from kawan k where k.id = kawan and (select auth.uid()) in (k.peminta, k.penerima)));
create policy p_usulan on usulan for select to authenticated using (true);
create policy p_suara on suara for select to authenticated using (pemilih = (select auth.uid()));

create function ajak_kawan(p_kode text) returns uuid language plpgsql security definer set search_path = '' as $$
declare v_tuju uuid; v_id uuid; v_aku uuid := auth.uid();
begin
  if v_aku is null then raise exception 'BELUM_MASUK'; end if;
  if (select count(*) from public.kawan where peminta = v_aku and dibuat > now() - interval '1 day') >= 5 then raise exception 'TERLALU_SERING'; end if;
  select id into v_tuju from public.profil where kode = upper(trim(p_kode));
  if v_tuju is null or v_tuju = v_aku then raise exception 'KODE_TIDAK_DIKENAL'; end if;
  insert into public.kawan (peminta, penerima) values (v_aku, v_tuju) returning id into v_id;
  return v_id;
end $$;
create function terima_kawan(p_id uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.kawan set status = 'aktif' where id = p_id and penerima = auth.uid() and status = 'menunggu';
  if not found then raise exception 'TIDAK_BERHAK'; end if;
end $$;
create function kirim_kabar(p_kawan uuid, p_teks text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.kawan where id = p_kawan and status = 'aktif' and auth.uid() in (peminta, penerima)) then raise exception 'TIDAK_BERHAK'; end if;
  insert into public.kabar_kawan values (p_kawan, auth.uid(), (now() at time zone 'Asia/Jakarta')::date, p_teks);
exception when unique_violation then raise exception 'SUDAH_HARI_INI';
end $$;
create function ajukan_usulan(p_jenis text) returns uuid language plpgsql security definer set search_path = '' as $$
declare v uuid;
begin
  if auth.uid() is null then raise exception 'BELUM_MASUK'; end if;
  if exists (select 1 from public.usulan where pengusul = auth.uid() and tutup > now()) then raise exception 'MASIH_ADA_USULAN'; end if;
  insert into public.usulan (pengusul, jenis) values (auth.uid(), p_jenis) returning id into v; return v;
end $$;
create function pilih_usulan(p_id uuid, p_setuju boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'BELUM_MASUK'; end if;
  if not exists (select 1 from public.usulan where id = p_id and tutup > now()) then raise exception 'SUDAH_TUTUP'; end if;
  insert into public.suara values (p_id, auth.uid(), p_setuju) on conflict (usulan, pemilih) do update set setuju = excluded.setuju;
end $$;
create function hasil_usulan(p_id uuid) returns table (setuju bigint, total bigint) language sql stable security definer set search_path = '' as
$$ select count(*) filter (where s.setuju), count(*) from public.suara s where s.usulan = p_id and auth.uid() is not null $$;

revoke execute on function ajak_kawan(text), terima_kawan(uuid), kirim_kabar(uuid, text), ajukan_usulan(text), pilih_usulan(uuid, boolean), hasil_usulan(uuid) from public, anon;
grant execute on function ajak_kawan(text), terima_kawan(uuid), kirim_kabar(uuid, text), ajukan_usulan(text), pilih_usulan(uuid, boolean), hasil_usulan(uuid) to authenticated;
