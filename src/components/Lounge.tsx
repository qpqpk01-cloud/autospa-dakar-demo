import { ChapterHead } from "./ChapterHead";

export function Lounge() {
  return (
    <section className="lounge" id="lounge">
      <div className="lounge-frame">
        <img
          className="lounge-photo"
          src="/images/coffee-lounge.webp"
          alt="Чашка кофе в зоне ожидания, за стеклом виден бокс с машиной"
          width={1920}
          height={1080}
          loading="lazy"
        />
        <div className="lounge-panel">
          <ChapterHead index="04" title="Пока машина в боксе — кофе за стеклом" />
          <p className="prose" style={{ marginTop: "1rem" }}>
            Зона ожидания смотрит на бокс. Пока машину моют или чистят салон, здесь свежий кофе и тихое место, чтобы поработать.
          </p>
        </div>
      </div>
    </section>
  );
}
