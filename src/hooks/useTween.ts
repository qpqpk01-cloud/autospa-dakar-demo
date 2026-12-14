import { useEffect, useRef, useState } from "react";

const EASE = (t: number) => 1 - (1 - t) ** 3;

export function useTween(value: number, reduced: boolean, ms = 300) {
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);

  useEffect(() => {
    if (reduced) {
      shownRef.current = value;
      setShown(value);
      return;
    }
    const start = shownRef.current;
    const end = value;
    if (start === end) return;
    const began = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - began) / ms);
      const next = Math.round(start + (end - start) * EASE(progress));
      shownRef.current = next;
      setShown(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduced, ms]);

  return shown;
}
