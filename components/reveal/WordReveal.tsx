"use client";

import { useEffect, useRef, useState } from "react";
import { SCROLL_REVEAL, onFirstView } from "@/lib/motion";

type Props = {
  text: string;
  stagger?: number;
  duration?: number;
  base?: number;
  /** When provided, reveal is gated on this flag instead of the viewport. */
  play?: boolean;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  style?: React.CSSProperties;
};

/** Clip-mask word-by-word slide-up reveal (easeOutExpo). */
export default function WordReveal({
  text,
  stagger = 100,
  duration = 1000,
  base = 0,
  play,
  as = "span",
  className = "",
  style,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [inview, setInview] = useState(false);
  const gated = play !== undefined;

  useEffect(() => {
    if (gated || !ref.current) return;
    return onFirstView(ref.current, () => setInview(true));
  }, [gated]);

  const on = gated ? play : inview;
  // Loader-gated intros keep their own timing; scroll reveals are capped.
  const dur = gated ? duration : Math.min(duration, SCROLL_REVEAL.maxDuration);
  const step = gated ? stagger : Math.min(stagger, SCROLL_REVEAL.maxSpread / 2);
  const start = gated ? base : Math.min(base, SCROLL_REVEAL.maxDelay);
  const words = text.split(" ");
  const Tag = as as React.ElementType;

  return (
    <Tag ref={ref as never} className={`words ${on ? "in" : ""} ${className}`.trim()} style={style}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="clip-word">
            <span
              style={{
                transition: `transform ${dur}ms var(--expo), opacity ${dur}ms var(--expo)`,
                transitionDelay: `${start + i * step}ms`,
              }}
            >
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
