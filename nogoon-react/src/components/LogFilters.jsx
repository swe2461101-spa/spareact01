import { useI18n } from "../i18n/I18nContext.jsx";
import { LOG_TYPES } from "../config.js";
import { SelectBox } from "./FormField.jsx";

export default function LogFilters({ fields, filters, onChange, onAdd }) {
  const { t } = useI18n();
  const fieldItems = [{ value: "", label: t("common.all") }, ...fields.map((f) => ({ value: f.id, label: f.name }))];
  const typeItems = [{ value: "", label: t("common.all") }, ...LOG_TYPES.map((k) => ({ value: k, label: t(`types.${k}`) }))];
  const set = (name) => (e) => onChange({ ...filters, [name]: e.target.value });

  return (
    <div className="columns is-vcentered">
      <div className="column is-3">
        <SelectBox items={fieldItems} value={filters.fieldId} onChange={set("fieldId")} />
      </div>
      <div className="column is-3">
        <SelectBox items={typeItems} value={filters.type} onChange={set("type")} />
      </div>
      <div className="column">
        <input className="input" type="search" placeholder={t("common.search")} value={filters.q} onChange={set("q")} />
      </div>
      <div className="column is-narrow">
        <button className="button is-primary is-fullwidth" type="button" onClick={onAdd}>
          <span className="icon">
            <i className="fa-solid fa-plus"></i>
          </span>
          <span>{t("log.add")}</span>
        </button>
      </div>
    </div>
  );
}
