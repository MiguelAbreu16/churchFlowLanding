import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToSection } from "./scrollToSection";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace(/^#/, "");
      // Wait a frame so the destination page can paint
      const t1 = window.setTimeout(() => scrollToSection(id, { behavior: "smooth" }), 40);
      const t2 = window.setTimeout(() => scrollToSection(id, { behavior: "smooth" }), 200);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [pathname, hash]);

  return null;
}
