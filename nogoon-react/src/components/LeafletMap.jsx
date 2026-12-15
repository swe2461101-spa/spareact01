import { useEffect, useRef } from "react";
import L, { createTileLayer } from "../lib/leaflet.js";
import { useI18n } from "../i18n/I18nContext.jsx";
import { escapeHtml, formatNumber } from "../fn/format.js";
import { getFieldMarkers, hasCoords } from "../services/mapService.js";
import { MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM, MAP_FIELD_ZOOM } from "../config.js";

// Талбай бүрийг marker болгон зурна (OpenStreetMap)
export default function LeafletMap({ fields, logs }) {
  const { t, lang } = useI18n();
  const elRef = useRef(null);

  useEffect(() => {
    // Leaflet popup нь HTML string авдаг тул хэрэглэгчийн өгөгдлийг escape хийнэ
    const popupHtml = ({ field, logCount, lastLog }) => {
      const last = lastLog ? `${escapeHtml(lastLog.date)} — ${t(`types.${lastLog.type}`)}` : "—";
      return `
        <strong>${escapeHtml(field.name)}</strong><br />
        ${escapeHtml(field.location)}<br />
        ${t("fields.area")}: ${formatNumber(field.area)}<br />
        ${t("fields.soil")}: ${escapeHtml(field.soil) || "—"}<br />
        ${t("fields.logCount")}: ${logCount}<br />
        ${t("map.lastActivity")}: ${last}<br />
        <a href="#/log">${t("map.openLog")}</a>`;
    };

    const map = L.map(elRef.current).setView(MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM);
    createTileLayer().addTo(map);

    const markers = getFieldMarkers(fields, logs);
    const layers = markers.map((m) =>
      L.marker([m.field.lat, m.field.lng]).addTo(map).bindPopup(popupHtml(m)).bindTooltip(m.field.name),
    );

    if (layers.length === 1) {
      map.setView([markers[0].field.lat, markers[0].field.lng], MAP_FIELD_ZOOM);
    } else if (layers.length > 1) {
      map.fitBounds(L.featureGroup(layers).getBounds().pad(0.2));
    }

    return () => map.remove();
    // t нь хэл солигдоход л өөрчлөгдөнө
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields, logs, lang]);

  return <div ref={elRef} className="app-map"></div>;
}

export function UnlocatedList({ fields }) {
  const { t } = useI18n();
  const missing = fields.filter((f) => !hasCoords(f));
  if (!missing.length) return null;
  return (
    <div className="notification is-warning is-light mt-4">
      <p className="has-text-weight-semibold">{t("map.noCoords")}</p>
      <p>{missing.map((f) => f.name).join(", ")}</p>
    </div>
  );
}
