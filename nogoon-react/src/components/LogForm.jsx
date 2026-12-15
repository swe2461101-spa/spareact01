import { useState } from "react";
import { useI18n } from "../i18n/I18nContext.jsx";
import { LOG_TYPES, UNITS } from "../config.js";
import { today } from "../fn/format.js";
import { FormModal } from "./Modal.jsx";
import { FormField, SelectBox } from "./FormField.jsx";

// Бүртгэл нэмэх / засах цонх. log = {} бол шинэ бүртгэл
export default function LogForm({ log, fields, onSave, onClose }) {
  const { t } = useI18n();
  const [v, setV] = useState({
    id: log.id,
    date: log.date || today(),
    fieldId: log.fieldId ?? fields[0]?.id ?? "",
    type: log.type || "sowing",
    crop: log.crop ?? "",
    quantity: log.quantity ?? "",
    unit: log.unit || "kg",
    cost: log.cost ?? "",
    notes: log.notes ?? "",
  });
  const bind = (name) => ({ value: v[name], onChange: (e) => setV((s) => ({ ...s, [name]: e.target.value })) });

  const fieldItems = fields.map((f) => ({ value: f.id, label: f.name }));
  const typeItems = LOG_TYPES.map((k) => ({ value: k, label: t(`types.${k}`) }));
  const unitItems = UNITS.map((k) => ({ value: k, label: t(`units.${k}`) }));
  const crops = t("cropList");

  return (
    <FormModal
      title={log.id ? t("log.editTitle") : t("log.add")}
      onClose={onClose}
      onSubmit={() => onSave({ ...v, quantity: Number(v.quantity) || 0, cost: Number(v.cost) || 0 })}
    >
      <div className="columns is-multiline">
        <FormField label={t("log.date")}>
          <input className="input" type="date" name="date" required {...bind("date")} />
        </FormField>
        <FormField label={t("log.field")}>
          <SelectBox name="fieldId" required items={fieldItems} {...bind("fieldId")} />
        </FormField>
        <FormField label={t("log.type")}>
          <SelectBox name="type" items={typeItems} {...bind("type")} />
        </FormField>
        <FormField label={t("log.crop")}>
          <input className="input" name="crop" list="cropOptions" {...bind("crop")} />
          <datalist id="cropOptions">
            {crops.map((c) => (
              <option key={c} value={c}></option>
            ))}
          </datalist>
        </FormField>
        <FormField label={t("log.quantity")}>
          <input className="input" type="number" min="0" step="any" name="quantity" {...bind("quantity")} />
        </FormField>
        <FormField label={t("log.unit")}>
          <SelectBox name="unit" items={unitItems} {...bind("unit")} />
        </FormField>
        <FormField label={t("log.cost")} size={12}>
          <input className="input" type="number" min="0" step="any" name="cost" {...bind("cost")} />
        </FormField>
        <FormField label={t("log.notes")} size={12}>
          <textarea className="textarea" name="notes" rows="2" {...bind("notes")} />
        </FormField>
      </div>
    </FormModal>
  );
}
