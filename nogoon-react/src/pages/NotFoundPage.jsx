import PageLayout from "../layouts/PageLayout.jsx";
import { useI18n } from "../i18n/I18nContext.jsx";

export default function NotFoundPage() {
  const { t } = useI18n();
  return (
    <PageLayout id="notFound" title={t("notFound.title")}>
      <p className="has-text-centered">{t("notFound.text")}</p>
    </PageLayout>
  );
}
