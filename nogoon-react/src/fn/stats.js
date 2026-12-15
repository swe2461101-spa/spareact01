export function computeStats(fields, logs) {
  return {
    fields: fields.length,
    area: fields.reduce((s, f) => s + (Number(f.area) || 0), 0),
    logs: logs.length,
    harvest: logs.filter((l) => l.type === "harvest" && l.unit === "kg").reduce((s, l) => s + (Number(l.quantity) || 0), 0),
    cost: logs.reduce((s, l) => s + (Number(l.cost) || 0), 0),
  };
}

// Талбай + ургамлаар бүлэглэсэн нэгтгэл
export function summarizeByCrop(fields, logs) {
  const map = new Map();
  for (const l of logs) {
    const key = `${l.fieldId}|${l.crop || ""}`;
    const r = map.get(key) ?? { fieldId: l.fieldId, crop: l.crop || "", first: null, harvest: 0, cost: 0, entries: 0 };
    r.entries++;
    r.cost += Number(l.cost) || 0;
    if (l.type === "sowing" && (!r.first || l.date < r.first)) r.first = l.date;
    if (l.type === "harvest" && l.unit === "kg") r.harvest += Number(l.quantity) || 0;
    map.set(key, r);
  }
  const nameOf = (id) => fields.find((f) => f.id === id)?.name ?? "";
  return [...map.values()].sort((a, b) => nameOf(a.fieldId).localeCompare(nameOf(b.fieldId)) || a.crop.localeCompare(b.crop));
}
