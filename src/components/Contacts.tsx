import { business, heroBookingText } from "../data/business";
import { whatsappLink } from "../data/prices";
import { ChapterHead } from "./ChapterHead";

export function Contacts() {
  return (
    <section className="section-pad" id="contacts">
      <div className="measure">
        <ChapterHead index="05" title="Бокс на Хаджи Булача, 35а" />
        <a className="phone-xl" href={business.phoneTel}>
          {business.phoneDisplay}
        </a>
        <div className="contact-actions">
          <a className="btn btn-fill" href={whatsappLink(heroBookingText)} target="_blank" rel="noopener noreferrer">
            Записаться в WhatsApp
          </a>
          <a className="btn btn-line" href={business.instagram} target="_blank" rel="noopener noreferrer">
            Instagram {business.instagramHandle}
          </a>
        </div>
        <p className="address-xl">{business.address}</p>
        <p className="prose">{business.hours}</p>
        <div className="route-actions">
          <a className="btn btn-line" href={business.yandexUrl} target="_blank" rel="noopener noreferrer">
            Открыть в Яндекс Картах
          </a>
          <a className="btn btn-line" href={business.gisUrl} target="_blank" rel="noopener noreferrer">
            2ГИС
          </a>
        </div>
        <ul className="ratings">
          <li>
            <a href={business.yandexUrl} target="_blank" rel="noopener noreferrer">
              Яндекс {business.yandexScore} · {business.yandexCount}
            </a>
          </li>
          <li>
            <a href={business.gisUrl} target="_blank" rel="noopener noreferrer">
              2ГИС {business.gisScore} · {business.gisCount}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
