import { business } from "../data/business";

export function Footer() {
  return (
    <footer className="foot">
      <div className="measure foot-row">
        <p>© 2026 Авто Спа ДакаР, Махачкала</p>
        <a href={business.phoneTel}>{business.phoneDisplay}</a>
      </div>
    </footer>
  );
}
