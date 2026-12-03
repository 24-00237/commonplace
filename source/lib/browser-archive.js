const dbReady = () => new Promise((resolve, reject) => {
  const request = indexedDB.open('commonplace-local', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('library');
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
export async function accessArchive(next, revision) {
  const db = await dbReady();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('library', next ? 'readwrite' : 'readonly');
    const store = tx.objectStore('library');
    const read = store.get('workspace');
    let result, conflict;
    read.onsuccess = () => {
      result = read.result || {workspace:{boards:[], blocks:[]}, revision:0};
      if (!next) return;
      if (result.revision !== revision) {
        conflict = new Error('Your space changed in another tab. Reload before saving.');
        tx.abort();
        return;
      }
      result = {workspace:next, revision:revision+1};
      store.put(result, 'workspace');
    };
    tx.oncomplete = () => { db.close(); resolve(result); };
    tx.onabort = () => { db.close(); reject(conflict || tx.error || new Error('Browser storage is unavailable.')); };
  });
}
export function imageData(file) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
