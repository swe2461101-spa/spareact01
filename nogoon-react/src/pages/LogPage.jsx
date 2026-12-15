import { useMemo, useState } from "react";
import PageLayout from "../layouts/PageLayout.jsx";
import DataBoundary from "../components/DataBoundary.jsx";
import LogFilters from "../components/LogFilters.jsx";
import LogTable from "../components/LogTable.jsx";
import LogForm from "../components/LogForm.jsx";
import { useFarm } from "../context/FarmContext.jsx";
import { useI18n } from "../i18n/I18nContext.jsx";

export default function LogPage() {
  const { t } = useI18n();
  return (
    <DataBoundary id="log" title={t("log.title")}>
      <LogContent />
    </DataBoundary>
  );
}

function LogContent() {
  const { t } = useI18n();
  const { fields, logs, saveLog, deleteLog } = useFarm();
  const [filters, setFilters] = useState({ fieldId: "", type: "", q: "" });
  const [editing, setEditing] = useState(null); // null = хаалттай, {} = шинэ, бүртгэл = засах

  // Шүүлтүүрийн утгаар түүхийг шүүнэ
  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return logs.filter((l) => {
      if (filters.fieldId && l.fieldId !== filters.fieldId) return false;
      if (filters.type && l.type !== filters.type) return false;
      if (q && !`${l.crop} ${l.notes}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [logs, filters]);

  function handleAdd() {
    if (!fields.length) {
      alert(t("log.needField"));
      return;
    }
    setEditing({});
  }

  async function handleDelete(l) {
    if (!confirm(t("common.confirmDelete"))) return;
    await deleteLog(l.id);
  }

  return (
    <PageLayout id="log" title={t("log.title")}>
      <LogFilters fields={fields} filters={filters} onChange={setFilters} onAdd={handleAdd} />
      <div className="box">
        <LogTable logs={filtered} fields={fields} onEdit={setEditing} onDelete={handleDelete} />
      </div>

      {editing && <LogForm log={editing} fields={fields} onSave={saveLog} onClose={() => setEditing(null)} />}
    </PageLayout>
  );
}
