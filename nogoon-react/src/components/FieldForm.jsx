import { useState } from "react";
import { useI18n } from "../i18n/I18nContext.jsx";
import { PROVINCES } from "../config.js";
import { FormModal } from "./Modal.jsx";
import { FormField, SelectBox } from "./FormField.jsx";
import MapPicker from "./MapPicker.jsx";

const num = (x) => (x === "" || x == null ? null : Number(x));

// Талбай нэмэх / засах цонх. field = {} бол шинэ талбай
export default function FieldForm({ field, onSave, onClose }) {
  const { t, provinceName } = useI18n();
  const [v, setV] = useState({
    id: field.id,
    name: field.name ?? "",
    province: field.province ?? "",
    location: field.location ?? "",
    area: field.area ?? "",
    lat: field.lat ?? "",
    lng: field.lng ?? "",
    soil: field.soil ?? "",
    notes: field.notes ?? "",
  });
  const bind = (name) => ({ value: v[name], onChange: (e) => setV((s) => ({ ...s, [name]: e.target.value })) });
  const provinceItems = [{ value: "", label: "—" }, ...PROVINCES.map((p) => ({ value: p.key, label: provinceName(p.key) }))];

  return (
    <FormModal
      title={field.id ? t("fields.editTitle") : t("fields.add")}
      onClose={onClose}
      onSubmit={() => onSave({ ...v, area: Number(v.area) || 0, lat: num(v.lat), lng: num(v.lng) })}
    >
      <div className="columns is-multiline">
        <FormField label={t("fields.name")} size={12}>
          <input className="input" name="name" required {...bind("name")} />
        </FormField>
        <FormField label={t("fields.province")}>
          <SelectBox name="province" items={provinceItems} {...bind("province")} />
        </FormField>
        <FormField label={t("fields.location")}>
          <input className="input" name="location" {...bind("location")} />
        </FormField>
        <FormField label={t("fields.area")}>
          <input className="input" type="number" min="0" step="any" name="area" {...bind("area")} />
        </FormField>
        <FormField label={t("fields.lat")}>
          <input className="input" type="number" step="any" min="-90" max="90" name="lat" {...bind("lat")} />
        </FormField>
        <FormField label={t("fields.lng")}>
          <input className="input" type="number" step="any" min="-180" max="180" name="lng" {...bind("lng")} />
        </FormField>
        <div className="column is-12">
          <p className="help mb-2">{t("fields.pickOnMap")}</p>
          <MapPicker lat={v.lat} lng={v.lng} onPick={(lat, lng) => setV((s) => ({ ...s, lat, lng }))} />
        </div>
        <FormField label={t("fields.soil")} size={12}>
          <input className="input" name="soil" {...bind("soil")} />
        </FormField>
        <FormField label={t("fields.notes")} size={12}>
          <textarea className="textarea" name="notes" rows="2" {...bind("notes")} />
        </FormField>
      </div>
    </FormModal>
  );
}
