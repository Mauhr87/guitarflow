/**
 * GuitarFlow — ProgressStorage
 * Persiste el Set de IDs de prácticas completadas en localStorage.
 */
const ProgressStorage = {
  KEY: 'gf_progress_v1',

  _load() {
    try { return new Set(JSON.parse(localStorage.getItem(this.KEY) || '[]')); }
    catch (e) { return new Set(); }
  },

  _save(set) {
    try { localStorage.setItem(this.KEY, JSON.stringify([...set])); }
    catch (e) { /* cuota llena — ignorar */ }
  },

  all()          { return this._load(); },
  isCompleted(id){ return this._load().has(id); },

  toggle(id) {
    const set = this._load();
    if (set.has(id)) { set.delete(id); } else { set.add(id); }
    this._save(set);
    return set.has(id);
  },

  countFor(ids) {
    const set = this._load();
    return ids.filter(id => set.has(id)).length;
  },
};

// ─────────────────────────────────────────────────────────────────────────────

/**
 * GuitarFlow — Storage
 * IndexedDB: guardar, cargar, renombrar y borrar prácticas generadas.
 */
const Storage = {
  DB_NAME: 'guitarflow',
  DB_VERSION: 1,
  STORE: 'practices',
  _db: null,

  async open() {
    if (this._db) return this._db;
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);
      request.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.STORE)) {
          const store = db.createObjectStore(this.STORE, { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt', { unique: false });
        }
      };
      request.onsuccess = e => { this._db = e.target.result; resolve(this._db); };
      request.onerror  = e => reject(e.target.error);
    });
  },

  async save(session, customTitle) {
    const db    = await this.open();
    const entry = {
      id:        session.id,
      title:     customTitle || session.title,
      config:    session.config,
      bpm:       session.bpm,
      tex:       session.tex,
      createdAt: Date.now(),
    };
    return new Promise((resolve, reject) => {
      const tx  = db.transaction(this.STORE, 'readwrite');
      const req = tx.objectStore(this.STORE).put(entry);
      req.onsuccess = () => resolve(entry);
      req.onerror   = e => reject(e.target.error);
    });
  },

  async list() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx      = db.transaction(this.STORE, 'readonly');
      const req     = tx.objectStore(this.STORE).index('createdAt').getAll();
      req.onsuccess = e => resolve([...e.target.result].reverse());
      req.onerror   = e => reject(e.target.error);
    });
  },

  async get(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx  = db.transaction(this.STORE, 'readonly');
      const req = tx.objectStore(this.STORE).get(id);
      req.onsuccess = e => resolve(e.target.result || null);
      req.onerror   = e => reject(e.target.error);
    });
  },

  async rename(id, newTitle) {
    const entry = await this.get(id);
    if (!entry) return;
    entry.title = newTitle;
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx  = db.transaction(this.STORE, 'readwrite');
      const req = tx.objectStore(this.STORE).put(entry);
      req.onsuccess = () => resolve(entry);
      req.onerror   = e => reject(e.target.error);
    });
  },

  async delete(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx  = db.transaction(this.STORE, 'readwrite');
      const req = tx.objectStore(this.STORE).delete(id);
      req.onsuccess = () => resolve();
      req.onerror   = e => reject(e.target.error);
    });
  },
};
