import { useEffect } from "preact/hooks";

interface AOSOptions {
  duration?: number;
  easing?: string;
  once?: boolean;
  mirror?: boolean;
}

const AOS_OPTIONS: AOSOptions = {
  duration: 600,
  easing: "ease-in-out",
  once: true,
  mirror: false,
};

/**
 * Initializes AOS (Animate On Scroll) after the component tree mounts.
 * AOS is a global library loaded via `public/vendor/aos/aos.js`.
 */
const useAOS = () => {
  useEffect(() => {
    try {
      const AOS = (window as unknown as { AOS?: { init: (o?: unknown) => void } }).AOS;
      if (typeof AOS?.init === "function") {
        AOS.init(AOS_OPTIONS);
      }
    } catch (error) {
      // AOS is a progressive enhancement; never let it block app rendering.
      console.warn("[useAOS] Failed to initialize AOS:", error);
    }
  }, []);
};

export default useAOS;