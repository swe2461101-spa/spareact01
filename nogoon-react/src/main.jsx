import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./scss/main.scss";
import App from "./App.jsx";
import { I18nProvider } from "./i18n/I18nContext.jsx";
import { FarmProvider } from "./context/FarmContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <I18nProvider>
        <FarmProvider>
          <App />
        </FarmProvider>
      </I18nProvider>
    </HashRouter>
  </StrictMode>,
);
