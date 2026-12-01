import { useEffect } from "preact/hooks";

const DEFAULT_THRESHOLD = 100;

/**
 * Toggles the `scrolled` class on <body> once the page is scrolled past the
 * threshold. This drives the header's scrolled styling (`.scrolled .header`).
 */
const useScrolledBody = (threshold: number = DEFAULT_THRESHOLD) => {
  useEffect(() => {
    const toggle = () => {
      document.body.classList.toggle("scrolled", window.scrollY > threshold);
    };

    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
    return () => window.removeEventListener("scroll", toggle);
  }, [threshold]);
};

export default useScrolledBody;