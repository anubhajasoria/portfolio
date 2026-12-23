"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/motion";
import "./ViewSwitch.css";

// One switch for both views, ported from the prototype's go(): the leaves shut,
// the route changes behind them, then they open. With reduced motion it switches at once.
// It lives in the root layout, so it (and the leaves) survive the route change.
const VIEWS = [
  { href: "/resume", label: "Resume", icon: "ic-r" },
  { href: "/", label: "Walking tour", icon: "ic-h" },
] as const;

export default function ViewSwitch() {
  const at = usePathname(), pathname = at === "/jaipur" ? "/" : at; // /jaipur is the haveli's terrace, so the switch reads it as the Walking tour
  // My Jaipur is for travellers, so the switch steps away up there. The address turns to /jaipur as the climb starts and back
  // as the walk down starts, so the address alone covers
  // a direct load, the climb, and the back and forward buttons. Hidden with visibility, it is also out of the tab order.
  const away = at === "/jaipur";
  const router = useRouter();
  const leaves = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    if (VIEWS.some(v => v.href === pathname)) {
      VIEWS.filter(v => v.href !== pathname).forEach(v => router.prefetch(v.href));
    }
  }, [router, pathname]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  // A new page is on screen: open the leaves again. Usually it is the one asked for, but if
  // Back (or anything else) lands the visitor elsewhere, the leaves must still open.
  useEffect(() => {
    if (!pending.current) return;
    pending.current = null;
    later(() => {
      leaves.current?.classList.remove("shut");
      later(() => leaves.current?.classList.remove("on"), 500);
    }, 160);
  }, [pathname]);

  // Each view opens at its top: the haveli on the street. The switch scrolls there itself and tells Next.js not to.
  // Next's own scroll looks for the new page's first visible element, and the haveli page has none of its own
  // (the house is in the shared layout), so it scrolled to a hidden element at the bottom, and the house walked you in.
  const swap = (href: string) => {
    window.scrollTo({ top: 0, behavior: "instant" });
    router.push(href, { scroll: false });
  };

  const go = (href: string) => {
    if (href === pathname || pending.current) return;
    if (reducedMotion()) return swap(href);
    const el = leaves.current!;
    pending.current = href;
    el.classList.add("on");
    el.getBoundingClientRect();
    el.classList.add("shut");
    later(() => swap(href), 480);
  };

  if (!VIEWS.some((v) => v.href === pathname) && !pending.current) return null;

  return (
    <>
      <div className={away ? "vsw away" : "vsw"} role="group" aria-label="Choose how to view this portfolio">
        {VIEWS.map((v) => (
          <Link key={v.href} href={v.href} prefetch={false}
            aria-current={v.href === pathname ? "page" : undefined}
            onNavigate={(event) => { event.preventDefault(); go(v.href); }}>
            <i className={v.icon} />
            {v.label}
          </Link>
        ))}
      </div>
      <div className="leaves" ref={leaves} aria-hidden="true">
        <i />
        <i />
      </div>
    </>
  );
}
