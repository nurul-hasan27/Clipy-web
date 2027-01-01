import { useCallback } from "react";
import { poseCat } from "./catMotion";
import useMotion from "./useMotion";

export default function useCat(ref, pose) {
  const draw = useCallback((svg, seconds) => poseCat(svg, pose, seconds), [pose]);
  useMotion(ref, draw, 1.2);
}
