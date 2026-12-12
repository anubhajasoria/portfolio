"use client";

import { useEffect, useRef, useState } from "react";
import { SCROLL_REVEAL, onFirstView } from "@/lib/motion";

type Props = {
  text: string;
  stagger?: number;
  delayIn?: number;
  duration?: number;
  className?: string;
};

/** Word-by-word fade + rise reveal (easeOutQuart). */
export default function FadeWords({ text, stagger = 28, delayIn = 0, duration = 700, className = "" }: Props) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [inview, setInview] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    return onFirstView(ref.current, () => setInview(true));
  }, []);

  const words = text.split(" ");
  // Readable on arrival: long paragraphs squeeze their stagger so the last
  // word starts within SCROLL_REVEAL.maxSpread.
  const dur = Math.min(duration, SCROLL_REVEAL.maxDuration);
  const step = Math.min(stagger, SCROLL_REVEAL.maxSpread / Math.max(1, words.length - 1));
  const start = Math.min(delayIn, SCROLL_REVEAL.maxDelay);

  return (
    <p ref={ref} className={`fade-words ${inview ? "in" : ""} ${className}`.trim()}>
      {words.map((w, i) => (
        <span key={i}>
          <span
            className="fw"
            style={{
              transition: `transform ${dur}ms var(--quart), opacity ${dur}ms var(--quart)`,
              transitionDelay: `${start + i * step}ms`,
            }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
