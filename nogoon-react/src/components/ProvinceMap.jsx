// Монгол улсын аймгийн SVG газрын зураг (src/assets/map.svg)
import { useEffect, useMemo, useRef } from "react";
import mapSvg from "../assets/map.svg?raw";
import { useI18n } from "../i18n/I18nContext.jsx";

export default function ProvinceMap({ fields, onSelect }) {
  const { lang, provinceName } = useI18n();
  const ref = useRef(null);
  const withFields = useMemo(() => new Set(fields.map((f) => f.province).filter(Boolean)), [fields]);

  // Аймгийн нэрийг одоогийн хэлээр солино
  useEffect(() => {
    ref.current.querySelectorAll("svg text").forEach((text) => {
      if (!text.dataset.key) text.dataset.key = text.textContent.trim();
      text.textContent = provinceName(text.dataset.key);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // Талбайтай аймгийг тодруулж, pin харуулна
  useEffect(() => {
    ref.current.querySelectorAll("svg path[name]").forEach((path) => {
      path.classList.toggle("has-fields", withFields.has(path.getAttribute("name")?.trim()));
    });
    ref.current.querySelectorAll("svg use").forEach((pin) => {
      pin.classList.toggle("is-visible", withFields.has(pin.getAttribute("class")?.split(" ")[0]?.trim()));
    });
  }, [withFields]);

  // Аймаг эсвэл pin дээр дарахад (event delegation)
  function handleClick(e) {
    const path = e.target.closest("path[name]");
    if (path) return onSelect(path.getAttribute("name").trim());
    const pin = e.target.closest("use.is-visible");
    if (pin) onSelect(pin.getAttribute("class").replace("is-visible", "").trim());
  }

  return (
    <div className="map-wrap">
      <div id="svg-container" ref={ref} onClick={handleClick} dangerouslySetInnerHTML={{ __html: mapSvg }} />
    </div>
  );
}
