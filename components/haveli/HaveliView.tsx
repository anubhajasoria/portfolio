"use client";

import { useEffect, useRef } from "react";
import { HAVELI_MARKUP } from "./markup";
import { runHaveli } from "./haveli-script";

// The haveli view. The markup is set once and never re-rendered by React;
// runHaveli drives it the same way the prototype's script did.
export default function HaveliView() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return runHaveli(ref.current);
  }, []);

  return <div className="view" id="view-haveli" ref={ref} dangerouslySetInnerHTML={{ __html: HAVELI_MARKUP }} />;
}
