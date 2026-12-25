// Jurnal dienkripsi di perangkat (AES-GCM, kunci dari kata sandi lewat PBKDF2).
// Kunci hanya hidup di memori halaman: tidak pernah ditulis ke penyimpanan mana pun.
const ULANG = 600000, enc = new TextEncoder(), dec = new TextDecoder();
const b64 = u => btoa(Array.from(u, c => String.fromCharCode(c)).join('')), ub = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
export const garamBaru = () => b64(crypto.getRandomValues(new Uint8Array(16)));
export async function kunciDari(sandi, garam) {
  const m = await crypto.subtle.importKey('raw', enc.encode(sandi.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: ub(garam), iterations: ULANG, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export async function tutup(kunci, data) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), isi: b64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, kunci, enc.encode(JSON.stringify(data))))) }; }
export async function buka(kunci, k) { return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ub(k.iv) }, kunci, ub(k.isi)))); }
