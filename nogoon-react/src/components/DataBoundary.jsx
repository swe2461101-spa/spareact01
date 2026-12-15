import PageLayout from "../layouts/PageLayout.jsx";
import { useFarm } from "../context/FarmContext.jsx";
import { useI18n } from "../i18n/I18nContext.jsx";

// Өгөгдөл ачаалж байх / алдаа гарсан үед хуудасны оронд харуулна
export default function DataBoundary({ id, title, children }) {
  const { status } = useFarm();
  const { t } = useI18n();

  if (status === "loading") {
    return (
      <PageLayout id={id} title={title}>
        <p>{t("common.loading")}</p>
      </PageLayout>
    );
  }
  if (status === "error") {
    return (
      <PageLayout id={id} title={title}>
        <p className="notification is-danger">{t("common.error")}</p>
      </PageLayout>
    );
  }
  return children;
}
