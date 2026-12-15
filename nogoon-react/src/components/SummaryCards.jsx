import { useI18n } from "../i18n/I18nContext.jsx";
import { formatNumber } from "../fn/format.js";

export default function SummaryCards({ stats }) {
  const { t } = useI18n();
  const items = [
    { icon: "fa-map-location-dot", color: "has-text-primary", label: t("overview.fields"), value: formatNumber(stats.fields) },
    { icon: "fa-ruler-combined", color: "has-text-info", label: t("overview.area"), value: formatNumber(stats.area) },
    { icon: "fa-book-open", color: "has-text-link", label: t("overview.logs"), value: formatNumber(stats.logs) },
    { icon: "fa-basket-shopping", color: "has-text-success", label: t("overview.harvest"), value: formatNumber(stats.harvest) },
    { icon: "fa-coins", color: "has-text-warning", label: t("overview.cost"), value: formatNumber(stats.cost) },
  ];
  return (
    <div className="columns is-multiline is-mobile">
      {items.map((i) => (
        <div className="column is-6-mobile is-4-tablet" key={i.icon}>
          <div className="box has-text-centered">
            <span className={`icon is-large ${i.color}`}>
              <i className={`fa-solid ${i.icon} fa-2x`}></i>
            </span>
            <p className="heading mt-2">{i.label}</p>
            <p className="title is-4">{i.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
