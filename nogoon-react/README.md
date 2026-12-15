# Ногоо тариалангийн талбайн түүх (React SPA)

Өмнөх Vanilla JS хувилбарыг **React + Vite** руу хөрвүүлсэн. Bulma + Sass, hash router (`#/overview` гэх мэт URL хэвээр), localStorage + seed.json, i18n (МН/EN), Leaflet газрын зураг, аймгийн SVG зураг бүгд хадгалагдсан.

## Ажиллуулах
1. `npm install`
2. `npm run dev` — хөгжүүлэлтийн сервер (http://localhost:5173)
3. `npm run build` — бэлэн хувилбарыг `docs/` хавтас руу гаргана (GitHub Pages)
4. `npm run preview` — build хийсэн хувилбарыг шалгах

## GitHub Pages
`npm run build`, дараа нь `git add -A`, `git commit -m "..."`, `git push origin master`. HashRouter ашигласан тул нэмэлт тохиргоо хэрэггүй.

## Бүтэц
```
src/
  main.jsx  App.jsx  config.js
  pages/        Overview, Fields, Log, Map, Report, NotFound
  layouts/      PageLayout, SplitPageLayout
  components/   Navbar, Footer, Modal (FormModal/InfoModal), FormField, FieldTable,
                LogTable, LogFilters, FieldForm, LogForm, SummaryCards, OverviewText,
                ProvinceMap (SVG), ProvinceFields, LeafletMap, MapPicker, DataBoundary
  context/      FarmContext.jsx   талбай/бүртгэлийн state + үйлдлүүд (useFarm)
  i18n/         I18nContext.jsx (useI18n), translations.js
  services/     farmService.js (localStorage + seed.json), mapService.js
  fn/           format.js, stats.js
  lib/          leaflet.js        marker icon засвар + tile layer
  assets/       map.svg
  data/         seed.json, txt.json
  scss/         main.scss + components/ + layouts/
```

## Хуучин → шинэ
| Хуучин | React |
|---|---|
| `router.js` + `routes.js` | `HashRouter` + `<Routes>` (`App.jsx`) |
| `render*()` template string + `innerHTML` | JSX компонент |
| `bind*Events()` / `addEventListener` | `onClick`, `onChange`, `useState` |
| `getCurrentLanguage()` / `t()` | `useI18n()` (`t`, `lang`, `toggleLanguage`, `provinceName`) |
| `getFields()` / `getLogs()` дуудлага хуудас бүрт | `useFarm()` (`fields`, `logs`, `saveField` ...) |
| `modal.js` (DOM үүсгэх) | `<FormModal>` / `<InfoModal>` (portal) |
| Font Awesome JS | Font Awesome CSS (React-ийн DOM-той зөрчилддөггүй) |
| `src/js/leaflet.js` (хуулсан) | npm `leaflet` |

API руу шилжих бол зөвхөн `services/farmService.js`-ийг өөрчилнө.
