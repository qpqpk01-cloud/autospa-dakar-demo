import { business } from "../data/business";

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <a href="#box" className="brand" translate="no" onClick={onNavigate}>
      <span className="mark">{business.mark}</span>
      <span className="place-line">Авто спа · {business.city}</span>
    </a>
  );
}
