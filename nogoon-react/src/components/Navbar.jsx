import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";

const links = [
  { to: "/overview", icon: "fa-gauge", color: "has-text-warning", key: "nav.overview" },
  { to: "/fields", icon: "fa-map-location-dot", color: "has-text-primary", key: "nav.fields" },
  { to: "/log", icon: "fa-book-open", color: "has-text-link", key: "nav.log" },
  { to: "/map", icon: "fa-earth-asia", color: "has-text-success", key: "nav.map" },
  { to: "/report", icon: "fa-chart-column", color: "has-text-info", key: "nav.report" },
];

export default function Navbar() {
  const { t, toggleLanguage } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <header className="app-sticky app-shadow">
      <nav className="navbar" role="navigation" aria-label="main navigation">
        <div className="container">
          <div className="navbar-brand">
            <Link className="navbar-item has-text-weight-bold is-uppercase app-logo" to="/overview">
              <span className="icon is-medium has-text-primary">
                <i className="fa-solid fa-seedling fa-lg"></i>
              </span>
              <p>
                <span className="is-hidden-mobile">{t("nav.brandSpan")}</span> {t("nav.brand")}
              </p>
            </Link>
            <a
              className={`navbar-burger ${open ? "is-active" : ""}`}
              role="button"
              tabIndex={0}
              aria-expanded={open}
              aria-label="menu"
              onClick={() => setOpen((o) => !o)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpen((o) => !o)}
            >
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </a>
          </div>
          <div className={`navbar-menu has-text-weight-semibold has-text-centered ${open ? "is-active" : ""}`} id="topNavbar">
            <div className="navbar-start app-top-navbar-right">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) => `navbar-item ${isActive ? "is-active" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  <span className={`icon ${l.color}`}>
                    <i className={`fa-solid ${l.icon}`}></i>
                  </span>
                  <span>{t(l.key)}</span>
                </NavLink>
              ))}
            </div>
            <div className="navbar-end">
              <a
                className="navbar-item"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  toggleLanguage();
                }}
              >
                {t("nav.language")}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
