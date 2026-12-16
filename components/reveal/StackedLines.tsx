"use client";

import { useEffect, useRef, useState } from "react";
import { SCROLL_REVEAL, onFirstView } from "@/lib/motion";

type Props = {
  lines: string[];
  stagger?: number;
  base?: number;
  duration?: number;
  play?: boolean;
  as?: "h1" | "h2" | "p";
  className?: string;
  style?: React.CSSProperties;
};

// easeOutExpo, written here because no shared stylesheet defines a curve variable any more.
const EXPO = "cubic-bezier(0.16,1,0.3,1)";

/** Clip-mask stacked-line slide-up reveal (easeOutExpo). */
export default function StackedLines({
  lines,
  stagger = 120,
  base = 0,
  duration = 950,
  play,
  as = "h2",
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
  const Tag = as as React.ElementType;

  return (
    <Tag ref={ref as never} className={`stack ${on ? "in" : ""} ${className}`.trim()} style={style}>
      {lines.map((line, i) => (
        <span className="clip-line" key={i}>
          <span
            style={{
              transition: `transform ${dur}ms ${EXPO}, opacity ${dur}ms ${EXPO}`,
              transitionDelay: `${start + i * step}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
