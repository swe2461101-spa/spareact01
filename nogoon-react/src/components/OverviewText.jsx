import { useI18n } from "../i18n/I18nContext.jsx";

// Танилцуулгын текст хэсэг
export default function OverviewText() {
  const { getTxt } = useI18n();
  return (
    <div className="app-overview-text">
      <p className="app-txt">{getTxt("overviewText")}</p>
    </div>
  );
}
