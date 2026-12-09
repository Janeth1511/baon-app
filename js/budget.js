/** budget.js — pure budget logic (no DOM, no storage). MIT */

/** Format a number as Philippine peso, e.g. "₱1,250.00". */

export function peso(n) {
 return new Intl.NumberFormat('en-PH', {
 style: 'currency', currency: 'PHP',
 }).format(n);

}

/** Date -> "YYYY-MM-DD" in local time. */

export function toISODate(d) {
 const m = String(d.getMonth() + 1).padStart(2, '0');
 const day = String(d.getDate()).padStart(2, '0');
 return `${d.getFullYear()}-${m}-${day}`;

}

/** "YYYY-MM-DD" -> Date at local midnight. */

export function fromISODate(s) {

 const [y, m, d] = s.split('-').map(Number);
 return new Date(y, m - 1, d);
}

/** Run one request in a transaction; resolve with its result. */

async function run(storeName, mode, fn) {
 const db = await openDB();
    return new Promise((resolve, reject) => {
     const tx = db.transaction(storeName, mode);
     const req = fn(tx.objectStore(storeName));
     tx.oncomplete = () => resolve(req?.result);
     tx.onerror = () => reject(tx.error);
    });

}

/* ---------- settings (FR-01) ---------- */

export async function getSetting(key, fallback = null) {
 const row = await run('settings', 'readonly', (s) => s.get(key));
 return row ? row.value : fallback;
}

export const setSetting = (key, value) =>
  run('settings', 'readwrite', (s) => s.put({ key, value }));