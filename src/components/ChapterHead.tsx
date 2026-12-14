import { useInViewClass } from "../hooks/useInViewClass";

export function ChapterHead({ index, title }: { index: string; title: string }) {
  const ref = useInViewClass<HTMLDivElement>();
  const lines = title.split("\n");

  return (
    <div className="chapter" ref={ref}>
      <p className="spec-index">
        {index} / 05
      </p>
      <div className="rule" aria-hidden="true" />
      <h2>
        {lines.map((line) => (
          <span className="mask" key={line}>
            <span>{line}</span>
          </span>
        ))}
      </h2>
    </div>
  );
}
