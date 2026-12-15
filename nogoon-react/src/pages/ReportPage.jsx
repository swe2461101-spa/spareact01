import { useMemo } from "react";
import PageLayout from "../layouts/PageLayout.jsx";
import DataBoundary from "../components/DataBoundary.jsx";
import { useFarm } from "../context/FarmContext.jsx";
import { useI18n } from "../i18n/I18nContext.jsx";
import { summarizeByCrop } from "../fn/stats.js";
import { formatNumber, toCsv, downloadFile } from "../fn/format.js";

export default function ReportPage() {
  const { t } = useI18n();
  return (
    <DataBoundary id="report" title={t("report.title")}>
      <ReportContent />
    </DataBoundary>
  );
}

function SummaryTable({ rows, fields }) {
  const { t } = useI18n();
  if (!rows.length) return <p className="has-text-grey">{t("common.noData")}</p>;
  const fieldName = (id) => fields.find((f) => f.id === id)?.name ?? "—";

  return (
    <div className="table-container">
      <table className="table is-striped is-fullwidth">
        <thead>
          <tr>
            <th>{t("log.field")}</th>
            <th>{t("log.crop")}</th>
            <th>{t("report.first")}</th>
            <th className="has-text-right">{t("report.harvest")}</th>
            <th className="has-text-right">{t("report.cost")}</th>
            <th className="has-text-right">{t("report.entries")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.fieldId}|${r.crop}`}>
              <td>{fieldName(r.fieldId)}</td>
              <td>{r.crop || "—"}</td>
              <td>{r.first ?? "—"}</td>
              <td className="has-text-right">{formatNumber(r.harvest, 1)}</td>
              <td className="has-text-right">{formatNumber(r.cost)}</td>
              <td className="has-text-right">{r.entries}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReportContent() {
  const { t } = useI18n();
  const { fields, logs, resetData } = useFarm();
  const rows = useMemo(() => summarizeByCrop(fields, logs), [fields, logs]);

  function exportCsv() {
    const fieldName = (id) => fields.find((f) => f.id === id)?.name ?? "";
    const header = [t("log.date"), t("log.field"), t("log.type"), t("log.crop"), t("log.quantity"), t("log.unit"), t("log.cost"), t("log.notes")];
    const data = logs.map((l) => [l.date, fieldName(l.fieldId), t(`types.${l.type}`), l.crop, l.quantity, t(`units.${l.unit}`), l.cost, l.notes]);
    downloadFile("field-log.csv", toCsv([header, ...data]), "text/csv");
  }

  async function handleReset() {
    if (!confirm(t("report.resetConfirm"))) return;
    await resetData();
  }

  return (
    <PageLayout id="report" title={t("report.title")}>
      <div className="buttons is-right">
        <button className="button is-primary" type="button" onClick={exportCsv}>
          <span className="icon">
            <i className="fa-solid fa-download"></i>
          </span>
          <span>{t("report.exportCsv")}</span>
        </button>
        <button className="button is-light" type="button" onClick={handleReset}>
          <span className="icon">
            <i className="fa-solid fa-rotate-left"></i>
          </span>
          <span>{t("report.reset")}</span>
        </button>
      </div>
      <div className="box">
        <h2 className="title is-5">{t("report.byCrop")}</h2>
        <SummaryTable rows={rows} fields={fields} />
      </div>
    </PageLayout>
  );
}
