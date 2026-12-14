import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChapterHead } from "./ChapterHead";
import { useTween } from "../hooks/useTween";
import {
  bodies,
  bookingText,
  bundleParts,
  formatDuration,
  formatRub,
  money,
  quote,
  scaledMinutes,
  services,
  whatsappLink,
  type BodyId,
} from "../data/prices";

export function Calculator() {
  const [body, setBody] = useState<BodyId>("sedan");
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const reduced = useReducedMotion() ?? false;
  const result = quote(body, selected);
  const shownPrice = useTween(result.price, reduced);
  const shownMinutes = useTween(result.minutes, reduced);
  const factor = bodies.find((item) => item.id === body)?.factor ?? 1;
  const empty = result.chosen.length === 0;

  const toggle = (id: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (id === "complex") {
        if (next.has("complex")) next.delete("complex");
        else {
          next.add("complex");
          for (const part of bundleParts) next.delete(part);
        }
        return next;
      }
      if (next.has(id)) next.delete(id);
      else {
        next.add(id);
        if ((bundleParts as readonly string[]).includes(id)) next.delete("complex");
      }
      return next;
    });
  };

  const moveBody = (delta: number) => {
    const index = bodies.findIndex((item) => item.id === body);
    const next = bodies[(index + delta + bodies.length) % bodies.length];
    setBody(next.id);
    requestAnimationFrame(() => document.getElementById(`body-${next.id}`)?.focus());
  };

  return (
    <section className="section-pad" id="calc">
      <div className="measure">
        <ChapterHead index="03" title="Ваш кузов — ваша цена" />
        <p className="prose" style={{ marginTop: "1rem" }}>
          Отметьте услуги. Сумма и время пересчитываются сразу и зависят от кузова.
        </p>
        <div
          className="bodies"
          role="radiogroup"
          aria-label="Тип кузова"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowDown") {
              event.preventDefault();
              moveBody(1);
            } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
              event.preventDefault();
              moveBody(-1);
            }
          }}
        >
          {bodies.map((item) => (
            <button
              key={item.id}
              id={`body-${item.id}`}
              type="button"
              className="body-choice"
              role="radio"
              aria-checked={body === item.id}
              tabIndex={body === item.id ? 0 : -1}
              onClick={() => setBody(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <ul className="service-list">
          {services.map((item) => {
            const checked = selected.has(item.id);
            return (
              <li key={item.id}>
                <label className="service-row">
                  <span className="service-name">
                    {item.name}
                    {item.note ? <span className="service-hint">{item.note}</span> : null}
                  </span>
                  <span className="spec-time">{formatDuration(scaledMinutes(item.minutes, factor))}</span>
                  <span className="spec-price">{formatRub(money(item.price, factor))}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(item.id)}
                    aria-label={item.name}
                  />
                </label>
              </li>
            );
          })}
        </ul>
        <div className="quote-bar">
          <p className="quote-sum" aria-live="polite">
            {empty ? "Выберите услуги" : `≈ ${formatRub(shownPrice)} · ≈ ${formatDuration(shownMinutes)}`}
          </p>
          <a className="btn btn-fill" href={whatsappLink(bookingText(body, selected))} target="_blank" rel="noopener noreferrer">
            {empty ? "Записаться и узнать цену" : "Записаться в WhatsApp"}
          </a>
        </div>
        <p className="disclaimer" id="price-note">
          Цены ориентировочные, точную стоимость назовём после осмотра.
        </p>
      </div>
    </section>
  );
}
