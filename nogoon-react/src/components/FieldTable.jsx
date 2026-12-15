import { useI18n } from "../i18n/I18nContext.jsx";
import { formatNumber } from "../fn/format.js";

export default function FieldTable({ fields, logs, onEdit, onDelete }) {
  const { t, provinceName } = useI18n();
  if (!fields.length) return <p className="has-text-grey">{t("common.noData")}</p>;

  return (
    <div className="table-container">
      <table className="table is-striped is-hoverable is-fullwidth">
        <thead>
          <tr>
            <th>{t("fields.name")}</th>
            <th>{t("fields.province")}</th>
            <th>{t("fields.location")}</th>
            <th className="has-text-right">{t("fields.area")}</th>
            <th>{t("fields.soil")}</th>
            <th className="has-text-right">{t("fields.logCount")}</th>
            <th>{t("common.actions")}</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((f) => (
            <tr key={f.id}>
              <td>
                <strong>{f.name}</strong>
              </td>
              <td>{provinceName(f.province) || "—"}</td>
              <td>{f.location}</td>
              <td className="has-text-right">{formatNumber(f.area)}</td>
              <td>{f.soil}</td>
              <td className="has-text-right">{logs.filter((l) => l.fieldId === f.id).length}</td>
              <td className="app-actions">
                <button type="button" className="button is-small is-light" title={t("common.edit")} onClick={() => onEdit(f)}>
                  <i className="fa-solid fa-pen"></i>
                </button>
                <button type="button" className="button is-small is-danger is-light" title={t("common.delete")} onClick={() => onDelete(f)}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
