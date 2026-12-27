import { useEffect } from "react";
import { poseCat } from "./catMotion";

// Animates a cat while it is on screen. With Reduce Motion on, it holds a still pose.
export default function useCat(ref, pose) {
  useEffect(() => {
    const svg = ref.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let visible = false;

    const frame = (now) => {
      poseCat(svg, pose, now / 1000);
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      if (calm.matches) poseCat(svg, pose, 1.2);
      else if (visible) raf = requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    poseCat(svg, pose, 1.2);
    observer.observe(svg);
    calm.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      calm.removeEventListener("change", update);
    };
  }, [ref, pose]);
}
