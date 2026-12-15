import { useI18n } from "../i18n/I18nContext.jsx";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer app-footer">
      <div className="content has-text-centered">
        <p>{t("footer")}</p>
      </div>
    </footer>
  );
}
