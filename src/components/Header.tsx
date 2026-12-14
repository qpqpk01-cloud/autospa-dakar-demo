import { useEffect, useState } from "react";
import { business } from "../data/business";
import { Brand } from "./Brand";

export function Header({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={solid ? "bar is-solid" : "bar"} {...(open ? { inert: "" } : {})}>
      <Brand />
      <div className="bar-actions">
        <a className="phone-link" href={business.phoneTel}>
          {business.phoneDisplay}
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={onOpen}
        >
          Меню
        </button>
      </div>
    </header>
  );
}
