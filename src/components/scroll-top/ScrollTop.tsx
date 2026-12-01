import { useEffect, useState } from "preact/hooks";

const SCROLL_THRESHOLD = 100;

/**
 * Floating "back to top" button. Visible after scrolling past the threshold and
 * smooth-scrolls to the top on click.
 */
const ScrollTop = () => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const onScroll = () => setActive(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#"
      id="scroll-top"
      class={`scroll-top d-flex align-items-center justify-content-center${
        active ? " active" : ""
      }`}
      onClick={(event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <i class="bi bi-arrow-up-short"></i>
    </a>
  );
};

export default ScrollTop;