import { useEffect } from "react";

// Calls draw(element, seconds) every frame while the element is on screen.
// With Reduce Motion on, it draws one still frame instead.
export default function useMotion(ref, draw, still) {
  useEffect(() => {
    const element = ref.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let visible = false;

    const frame = (now) => {
      draw(element, now / 1000);
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      if (calm.matches) draw(element, still);
      else if (visible) raf = requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    draw(element, still);
    observer.observe(element);
    calm.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      calm.removeEventListener("change", update);
    };
  }, [ref, draw, still]);
}
