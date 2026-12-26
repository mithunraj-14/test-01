/**
 * HandivaDB — Real Client-Side Database Layer (IndexedDB + LocalStorage fallback)
 * Stores:
 *   - users       (keyPath: 'email')
 *   - handicrafts (keyPath: 'id', indexes: region, state, category)
 *   - favorites   (keyPath: 'id', index: userEmail)
 */
(function () {
  'use strict';

  const DB_NAME = 'HandivaDB';
  const DB_VERSION = 1;
  const STORE_USERS = 'users';
  const STORE_CRAFTS = 'handicrafts';
  const STORE_FAVS = 'favorites';

  let dbInstance = null;
  let engineName = 'Initializing';
  let readyPromise = null;

  // Fallback keys if IndexedDB is unavailable in restricted contexts
  const FB_USERS = 'handiva_db_users_fb';
  const FB_CRAFTS = 'handiva_db_crafts_fb';
  const FB_FAVS = 'handiva_db_favs_fb';

  function readFb(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeFb(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors
    }
  }

  async function hashPassword(password) {
    const text = String(password || '');
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(`handiva-salt-v1:${text}`);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    // Simple deterministic fallback hash for non-secure contexts
    let h = 5381;
    for (let i = 0; i < text.length; i++) {
      h = ((h << 5) + h) ^ text.charCodeAt(i);
    }
    return `fb_${(h >>> 0).toString(16)}`;
  }

  function openIndexedDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (event) => {
        const db = event.target.result;

        if (!db.objectStoreNames.contains(STORE_USERS)) {
          db.createObjectStore(STORE_USERS, { keyPath: 'email' });
        }
        if (!db.objectStoreNames.contains(STORE_CRAFTS)) {
          const craftStore = db.createObjectStore(STORE_CRAFTS, { keyPath: 'id' });
          craftStore.createIndex('region', 'region', { unique: false });
          craftStore.createIndex('state', 'state', { unique: false });
          craftStore.createIndex('category', 'category', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_FAVS)) {
          const favStore = db.createObjectStore(STORE_FAVS, { keyPath: 'id' });
          favStore.createIndex('userEmail', 'userEmail', { unique: false });
        }
      };

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Failed to open HandivaDB'));
    });
  }

  function txPromise(storeName, mode, operation) {
    return new Promise((resolve, reject) => {
      const tx = dbInstance.transaction(storeName, mode);
      const store = tx.objectStore(storeName);
      const request = operation(store);
      tx.oncomplete = () => resolve(request ? request.result : undefined);
      tx.onerror = () => reject(tx.error || (request && request.error));
    });
  }

  async function seedHandicrafts(seedCrafts) {
    if (!Array.isArray(seedCrafts) || !seedCrafts.length) return;
    if (dbInstance) {
      const existingCount = await txPromise(STORE_CRAFTS, 'readonly', (s) => s.count());
      if (existingCount === seedCrafts.length) return;
      const tx = dbInstance.transaction(STORE_CRAFTS, 'readwrite');
      const store = tx.objectStore(STORE_CRAFTS);
      seedCrafts.forEach((craft) => store.put(craft));
      await new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } else {
      writeFb(FB_CRAFTS, seedCrafts);
    }
  }

  async function init(seedCrafts = []) {
    if (readyPromise) return readyPromise;
    readyPromise = (async () => {
      try {
        dbInstance = await openIndexedDB();
        engineName = 'IndexedDB';
      } catch {
        dbInstance = null;
        engineName = 'LocalStorage Fallback';
      }
      await seedHandicrafts(seedCrafts);
      return { engine: engineName, connected: true };
    })();
    return readyPromise;
  }

  // ---------- Handicrafts Table ----------
  async function getAllHandicrafts() {
    await init(window.HANDIVA_CRAFTS || []);
    if (dbInstance) {
      return (await txPromise(STORE_CRAFTS, 'readonly', (s) => s.getAll())) || [];
    }
    return readFb(FB_CRAFTS);
  }

  // ---------- Users Table ----------
  async function getUserByEmail(email) {
    const norm = String(email || '').trim().toLowerCase();
    if (!norm) return null;
    await init(window.HANDIVA_CRAFTS || []);
    if (dbInstance) {
      return (await txPromise(STORE_USERS, 'readonly', (s) => s.get(norm))) || null;
    }
    return readFb(FB_USERS).find((u) => u.email === norm) || null;
  }

  async function createUser({ name, email, password }) {
    const norm = String(email || '').trim().toLowerCase();
    const cleanName = String(name || norm.split('@')[0] || 'Explorer').trim();
    const username = `@${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18) || 'explorer'}`;
    const passwordHash = await hashPassword(password);
    const now = new Date().toISOString();

    const record = {
      email: norm,
      name: cleanName,
      username,
      passwordHash,
      createdAt: now,
      lastLoginAt: now
    };

    await init(window.HANDIVA_CRAFTS || []);
    if (dbInstance) {
      await txPromise(STORE_USERS, 'readwrite', (s) => s.put(record));
    } else {
      const users = readFb(FB_USERS).filter((u) => u.email !== norm);
      users.push(record);
      writeFb(FB_USERS, users);
    }
    return { name: record.name, username: record.username, email: record.email };
  }

  async function verifyUser(email, password) {
    const user = await getUserByEmail(email);
    if (!user) return { ok: false, reason: 'not_found' };
    const hash = await hashPassword(password);
    if (user.passwordHash !== hash) return { ok: false, reason: 'bad_password' };

    user.lastLoginAt = new Date().toISOString();
    if (dbInstance) {
      await txPromise(STORE_USERS, 'readwrite', (s) => s.put(user));
    } else {
      const users = readFb(FB_USERS).map((u) => (u.email === user.email ? user : u));
      writeFb(FB_USERS, users);
    }
    return {
      ok: true,
      user: { name: user.name, username: user.username, email: user.email }
    };
  }

  // ---------- Favorites Table ----------
  function favKey(userEmail, craftId) {
    const owner = (userEmail || 'guest').trim().toLowerCase();
    return `${owner}::${craftId}`;
  }

  async function getFavorites(userEmail) {
    const owner = (userEmail || 'guest').trim().toLowerCase();
    await init(window.HANDIVA_CRAFTS || []);
    let rows = [];
    if (dbInstance) {
      rows = await new Promise((resolve, reject) => {
        const tx = dbInstance.transaction(STORE_FAVS, 'readonly');
        const index = tx.objectStore(STORE_FAVS).index('userEmail');
        const req = index.getAll(owner);
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } else {
      rows = readFb(FB_FAVS).filter((r) => r.userEmail === owner);
    }
    return rows
      .sort((a, b) => String(a.savedAt).localeCompare(String(b.savedAt)))
      .map((r) => r.craftId);
  }

  async function addFavorite(userEmail, craftId) {
    const owner = (userEmail || 'guest').trim().toLowerCase();
    const record = {
      id: favKey(owner, craftId),
      userEmail: owner,
      craftId,
      savedAt: new Date().toISOString()
    };
    await init(window.HANDIVA_CRAFTS || []);
    if (dbInstance) {
      await txPromise(STORE_FAVS, 'readwrite', (s) => s.put(record));
    } else {
      const rows = readFb(FB_FAVS).filter((r) => r.id !== record.id);
      rows.push(record);
      writeFb(FB_FAVS, rows);
    }
  }

  async function removeFavorite(userEmail, craftId) {
    const id = favKey(userEmail, craftId);
    await init(window.HANDIVA_CRAFTS || []);
    if (dbInstance) {
      await txPromise(STORE_FAVS, 'readwrite', (s) => s.delete(id));
    } else {
      const rows = readFb(FB_FAVS).filter((r) => r.id !== id);
      writeFb(FB_FAVS, rows);
    }
  }

  async function clearFavorites(userEmail) {
    const owner = (userEmail || 'guest').trim().toLowerCase();
    await init(window.HANDIVA_CRAFTS || []);
    if (dbInstance) {
      const rows = await new Promise((resolve, reject) => {
        const tx = dbInstance.transaction(STORE_FAVS, 'readonly');
        const req = tx.objectStore(STORE_FAVS).index('userEmail').getAll(owner);
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      if (!rows.length) return;
      const tx = dbInstance.transaction(STORE_FAVS, 'readwrite');
      const store = tx.objectStore(STORE_FAVS);
      rows.forEach((r) => store.delete(r.id));
      await new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } else {
      writeFb(FB_FAVS, readFb(FB_FAVS).filter((r) => r.userEmail !== owner));
    }
  }

  async function getStats() {
    await init(window.HANDIVA_CRAFTS || []);
    if (dbInstance) {
      const [users, handicrafts, favorites] = await Promise.all([
        txPromise(STORE_USERS, 'readonly', (s) => s.count()),
        txPromise(STORE_CRAFTS, 'readonly', (s) => s.count()),
        txPromise(STORE_FAVS, 'readonly', (s) => s.count())
      ]);
      return { engine: engineName, connected: true, users, handicrafts, favorites };
    }
    return {
      engine: engineName,
      connected: true,
      users: readFb(FB_USERS).length,
      handicrafts: readFb(FB_CRAFTS).length,
      favorites: readFb(FB_FAVS).length
    };
  }

  async function exportSnapshot() {
    await init(window.HANDIVA_CRAFTS || []);
    const [users, handicrafts, favorites] = dbInstance
      ? await Promise.all([
          txPromise(STORE_USERS, 'readonly', (s) => s.getAll()),
          txPromise(STORE_CRAFTS, 'readonly', (s) => s.getAll()),
          txPromise(STORE_FAVS, 'readonly', (s) => s.getAll())
        ])
      : [readFb(FB_USERS), readFb(FB_CRAFTS), readFb(FB_FAVS)];

    return {
      database: DB_NAME,
      engine: engineName,
      exportedAt: new Date().toISOString(),
      users: (users || []).map(({ passwordHash, ...safe }) => safe),
      handicraftsCount: (handicrafts || []).length,
      favorites: favorites || []
    };
  }

  window.HandivaDB = {
    init,
    getAllHandicrafts,
    getUserByEmail,
    createUser,
    verifyUser,
    getFavorites,
    addFavorite,
    removeFavorite,
    clearFavorites,
    getStats,
    exportSnapshot
  };
})();
