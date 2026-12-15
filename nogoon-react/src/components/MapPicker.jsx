// Талбайн form доторх жижиг газрын зураг: дарж байршил сонгоно
import { useEffect, useRef } from "react";
import L, { createTileLayer } from "../lib/leaflet.js";
import { MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM, MAP_FIELD_ZOOM } from "../config.js";

const toPoint = (lat, lng) => {
  const la = parseFloat(lat);
  const ln = parseFloat(lng);
  return Number.isFinite(la) && Number.isFinite(ln) ? [la, ln] : null;
};

export default function MapPicker({ lat, lng, onPick }) {
  const elRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const onPickRef = useRef(onPick);
  const initial = useRef({ lat, lng });
  const fromClick = useRef(false);

  useEffect(() => {
    onPickRef.current = onPick;
  });

  // Газрын зургийг нэг удаа үүсгэнэ
  useEffect(() => {
    const point = toPoint(initial.current.lat, initial.current.lng);
    const map = L.map(elRef.current).setView(point ?? MAP_DEFAULT_CENTER, point ? MAP_FIELD_ZOOM : MAP_DEFAULT_ZOOM);
    createTileLayer().addTo(map);
    if (point) markerRef.current = L.marker(point).addTo(map);

    map.on("click", (e) => {
      fromClick.current = true;
      onPickRef.current(+e.latlng.lat.toFixed(6), +e.latlng.lng.toFixed(6));
    });

    mapRef.current = map;
    const timer = setTimeout(() => map.invalidateSize(), 0);
    return () => {
      clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  // lat/lng өөрчлөгдөхөд marker дагана (гараар бичсэн бол газрын зураг тийшээ шилжинэ)
  useEffect(() => {
    const map = mapRef.current;
    const point = toPoint(lat, lng);
    if (!map || !point) return;

    if (markerRef.current) markerRef.current.setLatLng(point);
    else markerRef.current = L.marker(point).addTo(map);

    if (fromClick.current) {
      fromClick.current = false;
      return;
    }
    const timer = setTimeout(() => map.setView(point, MAP_FIELD_ZOOM), 500);
    return () => clearTimeout(timer);
  }, [lat, lng]);

  return <div ref={elRef} className="app-picker-map"></div>;
}
