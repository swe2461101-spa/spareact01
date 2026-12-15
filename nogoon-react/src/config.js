// Төслийн тохиргоо
export const STORAGE_KEY = "farmFieldLog.v1";

export const LOG_TYPES = ["sowing", "watering", "fertilizing", "weeding", "pesticide", "harvest", "other"];
export const UNITS = ["kg", "g", "l", "pcs"];
export const TYPE_COLORS = {
  sowing: "is-success",
  watering: "is-info",
  fertilizing: "is-warning",
  weeding: "is-light",
  pesticide: "is-danger",
  harvest: "is-primary",
  other: "is-dark",
};

// Газрын зураг (Leaflet + OpenStreetMap)
export const MAP_DEFAULT_CENTER = [46.86, 103.85]; // Монгол улс
export const MAP_DEFAULT_ZOOM = 5;
export const MAP_FIELD_ZOOM = 15;
export const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
export const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

// Аймгууд (src/assets/map.svg доторх path[name] утгатай таарна)
export const PROVINCES = [
  { key: "Arkhangai", mn: "Архангай", en: "Arkhangai" },
  { key: "Bayan-Ulgii", mn: "Баян-Өлгий", en: "Bayan-Ulgii" },
  { key: "Bayankhongor", mn: "Баянхонгор", en: "Bayankhongor" },
  { key: "Bulgan", mn: "Булган", en: "Bulgan" },
  { key: "Darkhan-Uul", mn: "Дархан-Уул", en: "Darkhan-Uul" },
  { key: "Dornod", mn: "Дорнод", en: "Dornod" },
  { key: "Dornogovi", mn: "Дорноговь", en: "Dornogovi" },
  { key: "Dundgovi", mn: "Дундговь", en: "Dundgovi" },
  { key: "Govi-Altai", mn: "Говь-Алтай", en: "Govi-Altai" },
  { key: "Govi-Sumber", mn: "Говьсүмбэр", en: "Govi-Sumber" },
  { key: "Khentii", mn: "Хэнтий", en: "Khentii" },
  { key: "Khovd", mn: "Ховд", en: "Khovd" },
  { key: "Khuvsgul", mn: "Хөвсгөл", en: "Khuvsgul" },
  { key: "Orkhon", mn: "Орхон", en: "Orkhon" },
  { key: "Selenge", mn: "Сэлэнгэ", en: "Selenge" },
  { key: "Sukhbaatar", mn: "Сүхбаатар", en: "Sukhbaatar" },
  { key: "Tuv", mn: "Төв", en: "Tuv" },
  { key: "Ulaanbaatar", mn: "Улаанбаатар", en: "Ulaanbaatar" },
  { key: "Umnugovi", mn: "Өмнөговь", en: "Umnugovi" },
  { key: "Uvs", mn: "Увс", en: "Uvs" },
  { key: "Uvurkhangai", mn: "Өвөрхангай", en: "Uvurkhangai" },
  { key: "Zavkhan", mn: "Завхан", en: "Zavkhan" },
];
