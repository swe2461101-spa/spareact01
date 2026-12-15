import { useI18n } from "../i18n/I18nContext.jsx";
import { TYPE_COLORS } from "../config.js";
import { formatNumber } from "../fn/format.js";

export default function LogTable({ logs, fields, actions = true, onEdit, onDelete }) {
  const { t } = useI18n();
  if (!logs.length) return <p className="has-text-grey">{t("common.noData")}</p>;
  const fieldName = (id) => fields.find((f) => f.id === id)?.name ?? "—";

  return (
    <div className="table-container">
      <table className="table is-striped is-hoverable is-fullwidth">
        <thead>
          <tr>
            <th>{t("log.date")}</th>
            <th>{t("log.field")}</th>
            <th>{t("log.type")}</th>
            <th>{t("log.crop")}</th>
            <th className="has-text-right">{t("log.quantity")}</th>
            <th className="has-text-right">{t("log.cost")}</th>
            <th>{t("log.notes")}</th>
            {actions && <th>{t("common.actions")}</th>}
          </tr>
        </thead>
        <tbody>
          {logs.map((l) => (
            <tr key={l.id}>
              <td className="is-nowrap">{l.date}</td>
              <td>{fieldName(l.fieldId)}</td>
              <td>
                <span className={`tag ${TYPE_COLORS[l.type] ?? "is-dark"}`}>{t(`types.${l.type}`)}</span>
              </td>
              <td>{l.crop || "—"}</td>
              <td className="has-text-right is-nowrap">{l.quantity ? `${formatNumber(l.quantity, 2)} ${t(`units.${l.unit}`)}` : "—"}</td>
              <td className="has-text-right">{l.cost ? formatNumber(l.cost) : "—"}</td>
              <td>{l.notes}</td>
              {actions && (
                <td className="app-actions">
                  <button type="button" className="button is-small is-light" title={t("common.edit")} onClick={() => onEdit(l)}>
                    <i className="fa-solid fa-pen"></i>
                  </button>
                  <button type="button" className="button is-small is-danger is-light" title={t("common.delete")} onClick={() => onDelete(l)}>
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
