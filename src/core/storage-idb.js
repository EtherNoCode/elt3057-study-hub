const DB_NAME = 'elt3057_submissions_db_v1';
const STORE_NAME = 'submission_files';
const DB_VERSION = 1;

let dbPromise = null;

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('by_problem', 'problemId', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function getFilesForProblem(problemId) {
  const db = await openDb();
  if (!db) return [];
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const idx = tx.objectStore(STORE_NAME).index('by_problem');
    const req = idx.getAll(IDBKeyRange.only(String(problemId)));
    req.onsuccess = () => {
      const list = Array.isArray(req.result) ? req.result : [];
      list.sort((a, b) => (a.addedAt || 0) - (b.addedAt || 0));
      resolve(list);
    };
    req.onerror = () => resolve([]);
  });
}

export async function addFilesForProblem(problemId, files, role = 'work') {
  const db = await openDb();
  if (!db) return [];
  const added = [];
  const arr = Array.from(files || []);
  for (let i = 0; i < arr.length; i += 1) {
    const f = arr[i];
    if (!f) continue;
    const isImg = f.type?.startsWith('image/');
    const isPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name || '');
    if (!isImg && !isPdf) continue;

    const dataUrl = await readFileAsDataUrl(f);
    const rec = {
      id: `${problemId}_${role}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      problemId: String(problemId),
      role, // 'work' (bài làm) | 'prompt_img' (ảnh đề ngoài)
      name: f.name || (isImg ? `bai-lam-${i + 1}.png` : `bai-lam-${i + 1}.pdf`),
      type: f.type || (isPdf ? 'application/pdf' : 'image/png'),
      isImage: Boolean(isImg),
      isPdf: Boolean(isPdf),
      size: f.size || 0,
      dataUrl,
      addedAt: Date.now() + i,
    };
    added.push(rec);
  }

  if (!added.length) return [];

  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    for (const rec of added) store.put(rec);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return added;
}

export async function deleteFileById(fileId) {
  const db = await openDb();
  if (!db) return;
  await new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(fileId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function clearFilesForProblem(problemId) {
  const list = await getFilesForProblem(problemId);
  const db = await openDb();
  if (!db || !list.length) return;
  await new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    for (const rec of list) store.delete(rec.id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function getProblemFileCounts() {
  const db = await openDb();
  if (!db) return {};
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => {
      const counts = {};
      for (const rec of req.result || []) {
        counts[rec.problemId] = (counts[rec.problemId] || 0) + 1;
      }
      resolve(counts);
    };
    req.onerror = () => resolve({});
  });
}
