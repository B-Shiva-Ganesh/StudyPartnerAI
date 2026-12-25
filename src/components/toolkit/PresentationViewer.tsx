import { useState } from "react";
import type { PresentationSlide } from "../../types";

export default function PresentationViewer({ data }: { data: PresentationSlide[] }) {
  const [index, setIndex] = useState(0);
  const slide = data[index];
  if (!slide) return null;

  return (
    <div className="slide-viewer">
      <p className="flashcard-progress">
        Slide {index + 1} of {data.length}
      </p>

      <div className={`slide slide-${slide.layout}`}>
        <span className="slide-layout-tag">{slide.layout}</span>
        <h2>{slide.title}</h2>
        <ul>
          {slide.bulletPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="slide-summary">{slide.summary}</p>
      </div>

      <div className="flashcard-controls">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
        >
          ← Previous
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(data.length - 1, i + 1))}
          disabled={index === data.length - 1}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
