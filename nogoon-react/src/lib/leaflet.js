// Leaflet-ийг bundler-тэй ажиллуулах: default marker-ийн зургийн замыг засна
import L from "leaflet";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";
import { TILE_URL, TILE_ATTRIBUTION } from "../config.js";

L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

export function createTileLayer() {
  return L.tileLayer(TILE_URL, { maxZoom: 19, attribution: TILE_ATTRIBUTION });
}

export default L;
