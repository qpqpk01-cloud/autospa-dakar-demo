import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { ChapterHead } from "./ChapterHead";

export function Compare() {
  const [pos, setPos] = useState(50);
  const rootRef = useRef<HTMLDivElement>(null);
  const taken = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);
  const controls = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let played = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || played || taken.current) return;
        played = true;
        observer.disconnect();
        const run = animate(50, [30, 50], {
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (value) => {
            if (!taken.current) setPos(value);
          },
        });
        controls.current = run;
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      controls.current?.stop();
    };
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const moveTo = (clientX: number) => {
      const rect = node.getBoundingClientRect();
      if (!rect.width) return;
      const next = ((clientX - rect.left) / rect.width) * 100;
      setPos(Math.min(100, Math.max(0, next)));
    };
    const capture = (pointerId: number) => {
      try {
        node.setPointerCapture(pointerId);
      } catch {
        /* The pointer can already be inactive; tracking still follows the frame. */
      }
    };

    const down = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (event.pointerType === "mouse") event.preventDefault();
      node.focus({ preventScroll: true });
      taken.current = true;
      controls.current?.stop();
      const mouse = event.pointerType === "mouse";
      drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, active: mouse };
      if (mouse) {
        capture(event.pointerId);
        moveTo(event.clientX);
      }
    };
    const move = (event: PointerEvent) => {
      const state = drag.current;
      if (!state || state.id !== event.pointerId) return;
      if (!state.active) {
        const dx = event.clientX - state.x;
        const dy = event.clientY - state.y;
        if (Math.hypot(dx, dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          drag.current = null;
          return;
        }
        state.active = true;
        capture(event.pointerId);
      }
      moveTo(event.clientX);
    };
    const up = (event: PointerEvent) => {
      if (drag.current?.id !== event.pointerId) return;
      drag.current = null;
      try {
        if (node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
      } catch {
        /* Already released. */
      }
    };

    node.addEventListener("pointerdown", down);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", up);
    node.addEventListener("pointercancel", up);
    return () => {
      node.removeEventListener("pointerdown", down);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", up);
      node.removeEventListener("pointercancel", up);
    };
  }, []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const nudge = (delta: number) => {
      taken.current = true;
      controls.current?.stop();
      setPos((current) => Math.min(100, Math.max(0, current + delta)));
    };
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      nudge(-5);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      nudge(5);
    } else if (event.key === "Home") {
      event.preventDefault();
      nudge(-100);
    } else if (event.key === "End") {
      event.preventDefault();
      nudge(100);
    }
  };

  const value = Math.round(pos);

  return (
    <section className="section-pad" id="interior">
      <div className="measure">
        <ChapterHead index="02" title="Салон до химчистки и после неё" />
        <div className="split">
          <div className="compare-col">
          <div
            ref={rootRef}
            className="compare"
            role="slider"
            tabIndex={0}
            aria-label="Сравнение салона до химчистки и после"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={value}
            aria-valuetext={`${value} процентов, кадр до химчистки`}
            style={{
              ["--pos" as string]: `${pos}%`,
              ["--open" as string]: `${100 - pos}%`,
              ["--knob" as string]: `clamp(calc(1.375rem + 1px), ${pos}%, calc(100% - 1.375rem - 1px))`,
            }}
            onKeyDown={onKeyDown}
          >
            <img
              src="/images/interior-after.webp"
              alt="Салон после химчистки: чистая кожа и пластик"
              width={1600}
              height={1200}
              loading="lazy"
            />
            <img
              className="compare-before"
              src="/images/interior-before.webp"
              alt="Салон до химчистки: пыль на пластике и потёртости кожи"
              width={1600}
              height={1200}
              loading="lazy"
            />
            <span className="corner corner-before">До</span>
            <span className="corner corner-after">После</span>
            <div className="handle" aria-hidden="true" />
            <span className="handle-knob" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                <path
                  d="M8 6 L4 11 L8 16 M14 6 L18 11 L14 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </span>
          </div>
          <p className="disclaimer compare-hint">Потяните разделитель, чтобы сравнить.</p>
          </div>
          <div>
            <p className="prose">
              Химчистка снимает пыль и потёртости с сидений, потолка, ковров и пластика. Сухой туман убирает запах табака, еды и животных. Объём работ называем после осмотра.
            </p>
            <ul className="scope">
              <li>Сиденья</li>
              <li>Потолок</li>
              <li>Ковры</li>
              <li>Пластик</li>
              <li>Сухой туман</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
