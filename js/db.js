/** db.js — offline data for BAON using IndexedDB. MIT */

const DB_NAME = 'baon-db';

const DB_VERSION = 1;

/** Open the database (and create its stores on first run). */

function openDB() {

return new Promise((resolve, reject) => {

const req = indexedDB.open(DB_NAME, DB_VERSION);

req.onupgradeneeded = () => {

const db = req.result;

db.createObjectStore('settings', { keyPath: 'key' });

const store = db.createObjectStore('expenses', { keyPath: 'id' });

store.createIndex('by-date', 'date');

};

req.onsuccess = () => resolve(req.result);

req.onerror = () => reject(req.error);

});
}