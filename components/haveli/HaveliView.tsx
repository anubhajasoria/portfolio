"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PAGES } from "@/lib/data";
import { haveliMarkup } from "./markup";
import { runHaveli } from "./haveli-script";
import BellModal, { type BellKind } from "./BellModal";

// The haveli view. The markup is set once and never re-rendered by React;
// runHaveli drives it the same way the prototype's script did.
// The one React part is the contact form: a [data-bell] click sends "haveli:bell" and this opens BellModal.
export default function HaveliView() {
  const ref = useRef<HTMLDivElement>(null);
  // The page it opened on picks the headings (see haveliMarkup). It is built once and kept in state: React 19 rewrites
  // innerHTML whenever this object changes, even with the same text, and that would swap the house for fresh nodes
  // runHaveli never wired. The bell's state and the address both re-render this component, so the object must stay the same.
  const pathname = usePathname();
  const router = useRouter();
  const [markup] = useState(() => ({ __html: haveliMarkup(pathname === "/jaipur" ? "jaipur" : "haveli") }));
  const [hv, setHv] = useState<HTMLElement | null>(null);
  const [bell, setBell] = useState<{ el: HTMLElement; kind: BellKind } | null>(null);

  useEffect(() => {
    const r = ref.current;
    if (!r) return;
    const stop = runHaveli(r, () => router.replace("/jaipur", { scroll: false }));
    setHv(r.querySelector<HTMLElement>(".hv"));
    const ring = (e: Event) => {
      const d = (e as CustomEvent<{ el: HTMLElement; kind?: string }>).detail;
      setBell({ el: d.el, kind: d.kind === "call" ? "call" : "bell" });
    };
    window.addEventListener("haveli:bell", ring);
    return () => { window.removeEventListener("haveli:bell", ring); stop(); };
  }, [router]); // the router is one object for the life of the app, so this runs once

  // The tab names the page you are on. The script changes the address without loading a page, and Next.js then redraws
  // the head with the tags of the page it loaded, so the title is set here, after that redraw, each time the address changes.
  useEffect(() => {
    document.title = (pathname === "/jaipur" ? PAGES.jaipur : PAGES.haveli).title;
  }, [pathname]);

  const close = () => { bell?.el.focus({ preventScroll: true }); setBell(null); };

  return (
    <>
      <div className="view" id="view-haveli" ref={ref} dangerouslySetInnerHTML={markup} />
      {hv && <BellModal container={hv} kind={bell?.kind ?? null} onClose={close} />}
    </>
  );
}
