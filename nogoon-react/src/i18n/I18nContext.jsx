import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations.js";
import { PROVINCES } from "../config.js";
import txt from "../data/txt.json";

const DEFAULT_LANGUAGE = "mn";
const I18nContext = createContext(null);

function readLanguage() {
  try {
    return localStorage.getItem("language") || DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

// "nav.brand" гэх мэт замаар орчуулга авна
function translate(lang, path) {
  let value = translations[lang];
  for (const key of path.split(".")) value = value?.[key];
  return value ?? path;
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(readLanguage);

  useEffect(() => {
    try {
      localStorage.setItem("language", lang);
    } catch {
      /* localStorage хаалттай үед алгасна */
    }
    document.documentElement.lang = lang;
    document.title = translate(lang, "app.title");
  }, [lang]);

  const toggleLanguage = useCallback(() => setLang((l) => (l === "mn" ? "en" : "mn")), []);

  const value = useMemo(
    () => ({
      lang,
      toggleLanguage,
      t: (path) => translate(lang, path),
      // Аймгийн нэрийг одоогийн хэлээр буцаана
      provinceName: (key) => {
        const p = PROVINCES.find((x) => x.key === key);
        return p ? p[lang] || p.en : key || "";
      },
      // data/txt.json доторх танилцуулга текст
      getTxt: (key) => txt?.[lang]?.[key] || txt?.en?.[key] || "",
    }),
    [lang, toggleLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
