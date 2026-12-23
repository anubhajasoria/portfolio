"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { haveliMarkup } from "./markup";
import { runHaveli } from "./haveli-script";
import BellModal, { type BellKind } from "./BellModal";

// The haveli view. The markup is set once and never re-rendered by React;
// runHaveli drives it the same way the prototype's script did.
// The one React part is the contact form: a [data-bell] click sends "haveli:bell" and this opens BellModal.
export default function HaveliView() {
  const ref = useRef<HTMLElement>(null);
  // The page it opened on picks the headings (see haveliMarkup). It is built once and kept in state: React 19 rewrites
  // innerHTML whenever this object changes, even with the same text, and that would swap the house for fresh nodes
  // runHaveli never wired. The bell's state and the address both re-render this component, so the object must stay the same.
  const pathname = usePathname();
  const router = useRouter();
  const tour = useRef<ReturnType<typeof runHaveli> | null>(null);
  const [markup] = useState(() => ({ __html: haveliMarkup(pathname === "/jaipur" ? "jaipur" : "haveli") }));
  const [hv, setHv] = useState<HTMLElement | null>(null);
  const [bell, setBell] = useState<{ el: HTMLElement; kind: BellKind } | null>(null);

  useEffect(() => {
    const r = ref.current;
    if (!r) return;
    // Fragments never reach the server. Preserve bookmarks from the former resume homepage.
    if (location.pathname === "/" && /^#(summary|skills|experience|projects|education)$/.test(location.hash)) {
      location.replace("/resume" + location.search + location.hash);
      return;
    }
    // Resolve legacy terrace links before mounting the house so only Jaipur's head is loaded.
    const query = new URLSearchParams(location.search);
    if (location.pathname === "/" && (location.hash === "#jaipur" || query.get("view") === "terrace")) {
      query.delete("view");
      location.replace("/jaipur" + (query.size ? "?" + query : ""));
      return;
    }
    const instance = runHaveli(r, url => router.push(url, { scroll: false }));
    tour.current = instance;
    setHv(r.querySelector<HTMLElement>(".hv"));
    const ring = (e: Event) => {
      const d = (e as CustomEvent<{ el: HTMLElement; kind?: string }>).detail;
      setBell({ el: d.el, kind: d.kind === "call" ? "call" : "bell" });
    };
    window.addEventListener("haveli:bell", ring);
    return () => { window.removeEventListener("haveli:bell", ring); tour.current = null; instance.stop(); };
  }, [router]); // the router is one object for the life of the app, so this runs once

  // The shared layout survives navigation. Start the climb once the route has changed.
  useEffect(() => { tour.current?.route(); }, [pathname]);

  const close = () => { bell?.el.focus({ preventScroll: true }); setBell(null); };

  return (
    <>
      <main className="view" id="view-haveli" ref={ref} dangerouslySetInnerHTML={markup} />
      {hv && <BellModal container={hv} kind={bell?.kind ?? null} onClose={close} />}
    </>
  );
}
