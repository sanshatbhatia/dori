/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Pictures for the demo backend. localStorage only holds about 5 MB, which a handful of design
// previews and reference photos fills, so pictures are kept in IndexedDB and the records in
// localStorage carry a short `img:` key instead. Everything still stays on this device.

const DB_NAME = 'dori.demo.images';
const STORE = 'images';
const PREFIX = 'img:';
const MIN_LENGTH = 2000;

const cache = new Map<string, string>();
let idb: IDBDatabase | null = null;

const keyOf = (s: string) => {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  return `${PREFIX}${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}${s.length.toString(36)}`;
};

/** open the store, load its pictures and drop the ones no record uses any more */
export async function initImageStore(): Promise<void> {
  try {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE);
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
      r.onblocked = () => reject(new Error('blocked'));
    });
    const used = Object.keys(localStorage).map((k) => localStorage.getItem(k) || '').join('\n');
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const cur = tx.objectStore(STORE).openCursor();
      cur.onsuccess = () => {
        const c = cur.result;
        if (!c) return;
        const k = String(c.key);
        if (used.includes(`"${k}"`)) cache.set(k, c.value as string);
        else c.delete();
        c.continue();
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    idb = db;
  } catch {
    idb = null; // private browsing or no IndexedDB: pictures stay inline in localStorage
  }
}

/** JSON with large pictures moved to the image store */
export const packJson = (value: unknown): string =>
  JSON.stringify(value, (_k, v) => {
    if (!idb || typeof v !== 'string' || v.length < MIN_LENGTH || !v.startsWith('data:image/')) return v;
    const key = keyOf(v);
    if (!cache.has(key)) {
      cache.set(key, v);
      idb.transaction(STORE, 'readwrite').objectStore(STORE).put(v, key);
    }
    return key;
  });

/** the reverse of packJson */
export const unpackJson = (raw: string) =>
  JSON.parse(raw, (_k, v) => (typeof v === 'string' && v.startsWith(PREFIX) ? cache.get(v) ?? v : v));
