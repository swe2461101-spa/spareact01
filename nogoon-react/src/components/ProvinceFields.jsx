import { useI18n } from "../i18n/I18nContext.jsx";
import { formatNumber } from "../fn/format.js";

// Аймаг доторх талбайнуудын жагсаалт (InfoModal-ийн агуулга)
export default function ProvinceFields({ fields, logs }) {
  const { t } = useI18n();
  if (!fields.length) return <p className="has-text-grey">{t("overviewMap.noFields")}</p>;

  return (
    <div className="content">
      {fields.map((f) => {
        const own = logs.filter((l) => l.fieldId === f.id); // огноогоор буурах эрэмбэтэй
        const last = own[0] ? `${own[0].date} — ${t(`types.${own[0].type}`)}` : "—";
        return (
          <div className="box app-sublist-item" key={f.id}>
            <p className="has-text-weight-semibold mb-1">{f.name}</p>
            <p className="is-size-7 mb-0">
              {t("fields.area")}: {formatNumber(f.area)} · {t("fields.logCount")}: {own.length}
              <br />
              {t("map.lastActivity")}: {last}
            </p>
          </div>
        );
      })}
    </div>
  );
}
