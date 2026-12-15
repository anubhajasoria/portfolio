"use client";

import { useEffect, useRef, useState } from "react";
import { HAVELI_MARKUP } from "./markup";
import { runHaveli } from "./haveli-script";
import BellModal, { type BellKind } from "./BellModal";

// One object for every render. React 19 rewrites innerHTML whenever this object changes, even with the same text,
// and that would swap the house for fresh nodes runHaveli never wired. Now that the bell's state re-renders this
// component, the object has to stay the same.
const MARKUP = { __html: HAVELI_MARKUP };

// The haveli view. The markup is set once and never re-rendered by React;
// runHaveli drives it the same way the prototype's script did.
// The one React part is the contact form: a [data-bell] click sends "haveli:bell" and this opens BellModal.
export default function HaveliView() {
  const ref = useRef<HTMLDivElement>(null);
  const [hv, setHv] = useState<HTMLElement | null>(null);
  const [bell, setBell] = useState<{ el: HTMLElement; kind: BellKind } | null>(null);

  useEffect(() => {
    const r = ref.current;
    if (!r) return;
    const stop = runHaveli(r);
    setHv(r.querySelector<HTMLElement>(".hv"));
    const ring = (e: Event) => {
      const d = (e as CustomEvent<{ el: HTMLElement; kind?: string }>).detail;
      setBell({ el: d.el, kind: d.kind === "call" ? "call" : "bell" });
    };
    window.addEventListener("haveli:bell", ring);
    return () => { window.removeEventListener("haveli:bell", ring); stop(); };
  }, []);

  const close = () => { bell?.el.focus({ preventScroll: true }); setBell(null); };

  return (
    <>
      <div className="view" id="view-haveli" ref={ref} dangerouslySetInnerHTML={MARKUP} />
      {hv && <BellModal container={hv} kind={bell?.kind ?? null} onClose={close} />}
    </>
  );
}
