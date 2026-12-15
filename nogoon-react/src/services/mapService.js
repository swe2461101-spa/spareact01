// Газрын зурагт хэрэгтэй өгөгдлийг бэлтгэнэ (data layer)
export function hasCoords(field) {
  return Number.isFinite(field.lat) && Number.isFinite(field.lng);
}

// Координаттай талбайнуудыг сүүлийн бүртгэл, бүртгэлийн тоотой нь буцаана
export function getFieldMarkers(fields, logs) {
  return fields.filter(hasCoords).map((f) => {
    const own = logs.filter((l) => l.fieldId === f.id); // logs нь огноогоор буурах эрэмбэтэй
    return { field: f, logCount: own.length, lastLog: own[0] ?? null };
  });
}

// Аймгаар талбайг шүүх
export function getFieldsByProvince(fields, provinceKey) {
  return fields.filter((f) => f.province === provinceKey);
}
