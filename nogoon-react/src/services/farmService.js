// Services / Data layer: өгөгдөлтэй ажиллах бүх логик энд байна.
// Өгөгдөл хөтөч дээрх localStorage-д хадгалагдана. Анх удаа data/seed.json-оос ачаална.
// API руу шилжих бол зөвхөн энэ файлыг өөрчилнө (функцүүд async хэвээр).
import { STORAGE_KEY } from "../config.js";
import seed from "../data/seed.json";

let db = null;

function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export async function getDb() {
  if (db) return db;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      db = JSON.parse(saved);
      return db;
    } catch {
      /* эвдэрсэн өгөгдөл бол seed-ээс дахин ачаална */
    }
  }
  db = structuredClone(seed);
  persist();
  return db;
}

// React state-д шинэ reference очихын тулд хуулбар буцаана
export async function getFields() {
  return [...(await getDb()).fields];
}

// Хамгийн сүүлийн огноо эхэнд
export async function getLogs() {
  return [...(await getDb()).logs].sort((a, b) => b.date.localeCompare(a.date));
}

function upsert(list, data) {
  if (data.id) {
    const i = list.findIndex((x) => x.id === data.id);
    if (i >= 0) {
      list[i] = { ...list[i], ...data };
      return;
    }
  }
  list.push({ ...data, id: uid() });
}

export async function saveField(data) {
  upsert((await getDb()).fields, data);
  persist();
}

export async function deleteField(id) {
  const d = await getDb();
  d.fields = d.fields.filter((f) => f.id !== id);
  d.logs = d.logs.filter((l) => l.fieldId !== id);
  persist();
}

export async function saveLog(data) {
  upsert((await getDb()).logs, data);
  persist();
}

export async function deleteLog(id) {
  const d = await getDb();
  d.logs = d.logs.filter((l) => l.id !== id);
  persist();
}

export async function resetData() {
  localStorage.removeItem(STORAGE_KEY);
  db = null;
  return getDb();
}
