import { business, heroBookingText } from "../data/business";
import { whatsappLink } from "../data/prices";

export function Hero() {
  return (
    <section className="hero" id="box">
      <div className="hero-stage">
        <img
          className="hero-photo"
          src="/images/hero-car.webp"
          alt="Чёрный кроссовер в боксе с янтарными линиями света на потолке"
          width={1920}
          height={1080}
          {...{ fetchpriority: "high" }}
        />
        <span className="led led-1" aria-hidden="true" />
        <span className="led led-2" aria-hidden="true" />
        <span className="led led-3" aria-hidden="true" />
        <span className="led led-4" aria-hidden="true" />
      </div>
      <div className="hero-copy measure">
        <h1>
          <span className="mask">
            <span>Машина выходит</span>
          </span>
          <span className="mask">
            <span>из бокса как новая</span>
          </span>
        </h1>
        <div className="hero-rest">
          <p className="lede">
            Мойка, химчистка салона, нано-мойка и сухой туман. Пока работаем — кофе в нашей кофейне.
          </p>
          <div className="hero-actions">
            <a className="btn btn-fill" href={whatsappLink(heroBookingText)} target="_blank" rel="noopener noreferrer">
              Записаться в WhatsApp
            </a>
            <a className="btn btn-line" href="#calc">
              Рассчитать стоимость
            </a>
          </div>
          <ul className="fact-row">
            <li>{business.street}</li>
            <li>{business.hours}</li>
            <li>
              <a href={business.yandexUrl} target="_blank" rel="noopener noreferrer">
                Яндекс {business.yandexScore}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
