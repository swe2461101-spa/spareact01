import { useState } from "react";
import PageLayout from "../layouts/PageLayout.jsx";
import DataBoundary from "../components/DataBoundary.jsx";
import FieldTable from "../components/FieldTable.jsx";
import FieldForm from "../components/FieldForm.jsx";
import { useFarm } from "../context/FarmContext.jsx";
import { useI18n } from "../i18n/I18nContext.jsx";

export default function FieldsPage() {
  const { t } = useI18n();
  return (
    <DataBoundary id="fields" title={t("fields.title")}>
      <FieldsContent />
    </DataBoundary>
  );
}

function FieldsContent() {
  const { t } = useI18n();
  const { fields, logs, saveField, deleteField } = useFarm();
  const [editing, setEditing] = useState(null); // null = хаалттай, {} = шинэ, талбай = засах

  async function handleDelete(f) {
    if (!confirm(t("fields.deleteWarn"))) return;
    await deleteField(f.id);
  }

  return (
    <PageLayout id="fields" title={t("fields.title")}>
      <div className="buttons is-right">
        <button className="button is-primary" type="button" onClick={() => setEditing({})}>
          <span className="icon">
            <i className="fa-solid fa-plus"></i>
          </span>
          <span>{t("fields.add")}</span>
        </button>
      </div>
      <div className="box">
        <FieldTable fields={fields} logs={logs} onEdit={setEditing} onDelete={handleDelete} />
      </div>

      {editing && <FieldForm field={editing} onSave={saveField} onClose={() => setEditing(null)} />}
    </PageLayout>
  );
}
