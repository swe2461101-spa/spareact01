import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Хуудас солигдоход дээш гүйлгэнэ (хуучин router.js-ийн window.scrollTo(0, 0))
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
