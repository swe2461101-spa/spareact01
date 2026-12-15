import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "../i18n/I18nContext.jsx";

function useEscape(onClose) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
}

// Bulma modal + form: Хадгалах дарахад onSubmit() дуудаж, дууссаны дараа хаана
export function FormModal({ title, onSubmit, onClose, children }) {
  const { t } = useI18n();
  const ref = useRef(null);
  useEscape(onClose);

  useEffect(() => {
    ref.current?.querySelector("input:not([type=hidden]), select, textarea")?.focus();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await onSubmit();
    onClose();
  }

  return createPortal(
    <div className="modal is-active" ref={ref}>
      <div className="modal-background" onClick={onClose}></div>
      <div className="modal-card">
        <form className="app-modal-form" onSubmit={handleSubmit}>
          <header className="modal-card-head">
            <p className="modal-card-title">{title}</p>
            <button type="button" className="delete" aria-label="close" onClick={onClose}></button>
          </header>
          <section className="modal-card-body">{children}</section>
          <footer className="modal-card-foot">
            <button className="button is-primary" type="submit">
              {t("common.save")}
            </button>
            <button className="button" type="button" onClick={onClose}>
              {t("common.cancel")}
            </button>
          </footer>
        </form>
      </div>
    </div>,
    document.body,
  );
}

// Аймгийн мэдээлэл (талбайн жагсаалт) харуулах modal
export function InfoModal({ title, onClose, footer, children }) {
  useEscape(onClose);
  return createPortal(
    <div className="modal is-active">
      <div className="modal-background" onClick={onClose}></div>
      <div className="modal-card">
        <header className="modal-card-head">
          <p className="modal-card-title">{title}</p>
          <button className="delete" aria-label="close" onClick={onClose}></button>
        </header>
        <section className="modal-card-body">{children}</section>
        <footer className="modal-card-foot is-justify-content-flex-end">{footer}</footer>
      </div>
    </div>,
    document.body,
  );
}
