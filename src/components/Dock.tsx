import { useEffect, useState } from "react";
import { business, heroBookingText } from "../data/business";
import { whatsappLink } from "../data/prices";

export function Dock() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("box");
    const contacts = document.getElementById("contacts");
    const quote = document.querySelector(".quote-bar");
    if (!hero || !contacts) return;
    let heroGone = false;
    let contactsOn = false;
    let quoteOn = false;
    const apply = () => setOn(heroGone && !contactsOn && !quoteOn);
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
    const quoteObs = new IntersectionObserver(
      ([entry]) => {
        quoteOn = Boolean(entry?.isIntersecting);
        apply();
      },
    );
    heroObs.observe(hero);
    contactsObs.observe(contacts);
    if (quote) quoteObs.observe(quote);
    return () => {
      heroObs.disconnect();
      contactsObs.disconnect();
      quoteObs.disconnect();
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
