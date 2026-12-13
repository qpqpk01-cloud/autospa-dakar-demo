import { useEffect, useState } from "react";
import { business, heroBookingText } from "../data/business";
import { whatsappLink } from "../data/prices";

export function Dock() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("box");
    const contacts = document.getElementById("contacts");
    if (!hero || !contacts) return;
    let heroGone = false;
    let contactsOn = false;
    const apply = () => setOn(heroGone && !contactsOn);
    const heroObs = new IntersectionObserver(
      ([entry]) => {
        heroGone = !entry?.isIntersecting;
        apply();
      },
      { threshold: 0.12 },
    );
    const contactsObs = new IntersectionObserver(
      ([entry]) => {
        contactsOn = Boolean(entry?.isIntersecting);
        apply();
      },
      { threshold: 0.2 },
    );
    heroObs.observe(hero);
    contactsObs.observe(contacts);
    return () => {
      heroObs.disconnect();
      contactsObs.disconnect();
    };
  }, []);

  return (
    <div className={on ? "dock is-on" : "dock"} aria-hidden={on ? undefined : true} {...(on ? {} : { inert: "" })}>
      <a href={business.phoneTel}>Позвонить</a>
      <a href={whatsappLink(heroBookingText)} target="_blank" rel="noopener noreferrer" aria-label="Написать в WhatsApp">
        WhatsApp
      </a>
    </div>
  );
}
