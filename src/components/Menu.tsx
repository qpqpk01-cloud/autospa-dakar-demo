import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { business, chapters } from "../data/business";
import { Brand } from "./Brand";

const ease = [0.22, 1, 0.36, 1] as const;

export function Menu({ onClose }: { onClose: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusables = () =>
      [...root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((el) => !el.hasAttribute("disabled"));
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("is-locked");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("is-locked");
      if (restoreRef.current) previous?.focus();
    };
  }, [onClose]);

  const go = (id: string) => {
    restoreRef.current = false;
    onClose();
    window.setTimeout(() => {
      const heading = document.getElementById(id)?.querySelector("h1, h2");
      if (heading instanceof HTMLElement) {
        heading.tabIndex = -1;
        heading.focus();
      }
    }, 40);
  };

  return (
    <motion.div
      ref={rootRef}
      id="site-menu"
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Меню"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.5, ease }}
    >
      <div className="overlay-top">
        <Brand onNavigate={() => go("box")} />
        <button type="button" className="overlay-close" onClick={onClose}>
          Закрыть
        </button>
      </div>
      <ul className="overlay-list">
        {chapters.map((item, index) => (
          <li key={item.id}>
            <a href={`#${item.id}`} onClick={() => go(item.id)}>
              <span className="mask">
                <motion.span
                  className="spec-index"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 + index * 0.04, ease }}
                >
                  {item.index}
                </motion.span>
              </span>
              <span className="mask">
                <motion.span
                  style={{ display: "block" }}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 + index * 0.04, ease }}
                >
                  {item.label}
                </motion.span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="overlay-foot">
        <a href={business.phoneTel}>{business.phoneDisplay}</a>
        <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <p className="prose">
          {business.address}
          <br />
          {business.hours}
        </p>
      </div>
    </motion.div>
  );
}
