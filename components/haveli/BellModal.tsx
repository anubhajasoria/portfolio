"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useContactForm } from "@/lib/useContactForm";
import { reducedMotion } from "@/lib/motion";
import { SITE } from "@/lib/data";

// Knock on the door: the haveli's contact form, ported from docs/haveli-prototype.html.
// It sends through the same hook as the main site's ContactModal. Styles live in app/(haveli)/haveli/haveli.src.css.

export type BellKind = "bell" | "call";

// The words follow the button that opened the form.
const WORDS = {
  bell: { title: "Knock on the door", sub: "", no: "Walk away", done: "Someone is coming to the door." },
  call: { title: "Call me over", sub: "I am just in the next room. Tell me what you need.", no: "Never mind", done: "I heard you." },
} as const;
const FAIL = `That did not go through. Please try again, or write to ${SITE.email}.`;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELDS = ["name", "email", "text"] as const;
type Field = (typeof FIELDS)[number];

// off: hidden. shown: on the page without .open (fading in or out). on: open.
type Phase = "off" | "shown" | "on";

export default function BellModal({ container, kind, onClose }: {
  container: HTMLElement; // the .hv element, so the haveli's own rules (.hv .bell h2, .hv-btn) apply
  kind: BellKind | null; // null while closed
  onClose: () => void; // the parent returns focus to the opener
}) {
  const isOpen = kind !== null;
  const [lastKind, setLastKind] = useState<BellKind>("bell");
  if (kind && kind !== lastKind) setLastKind(kind); // keep the words during the fade out
  const t = WORDS[lastKind];

  const [phase, setPhase] = useState<Phase>("off");
  const [errs, setErrs] = useState<Partial<Record<Field, string>>>({});
  const { submit, reset, sending, success, error, firstName } = useContactForm();
  const sent = useRef(false);
  sent.current = success;

  const bellRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const inputs = { name: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null), text: useRef<HTMLTextAreaElement>(null) };
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Opening shows the panel, measures it once so the fade has a start, then adds .open (which also knocks the ring).
  // Closing drops .open and hides the panel after the fade.
  useLayoutEffect(() => {
    if (isOpen) {
      if (phase === "off") setPhase("shown");
      else if (phase === "shown") {
        bellRef.current?.getBoundingClientRect();
        setPhase("on");
        inputs.name.current?.focus({ preventScroll: true });
      }
    } else if (phase === "on") setPhase("shown");
    else if (phase === "shown") {
      const id = window.setTimeout(() => setPhase("off"), reducedMotion() ? 0 : 260);
      return () => window.clearTimeout(id);
    }
  }, [isOpen, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  // Each opening starts from the form. After a message went through, the form is also emptied.
  useEffect(() => {
    if (!isOpen) return;
    if (!sending) reset();
    const form = formRef.current;
    return () => { if (sent.current) form?.reset(); };
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Page scroll stays put while the form is open. The house may have set its own overflow: put that back after.
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement, prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = prev; };
  }, [isOpen]);

  // Keys belong to the form while it is open. A capture listener on window runs before every other key listener,
  // so the house behind it never sees them (its Escape closes rooms, its down arrow walks you in).
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.key === "Escape") { e.preventDefault(); closeRef.current(); return; }
      if (e.key !== "Tab" || !bellRef.current) return;
      // focus stays inside the form
      const f = [...bellRef.current.querySelectorAll<HTMLElement>("button,input,textarea,a[href]")]
        .filter((x) => x.getClientRects().length && !(x as HTMLButtonElement).disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1], at = document.activeElement;
      if (!bellRef.current.contains(at)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (e.shiftKey && at === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    };
    // The wheel and swipes too: the house turns them into a walk through the door behind the form.
    // Only stopped, never cancelled, so they still scroll the form itself.
    const hush = (e: Event) => e.stopPropagation();
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("wheel", hush, { capture: true, passive: true });
    window.addEventListener("touchmove", hush, { capture: true, passive: true });
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("wheel", hush, true);
      window.removeEventListener("touchmove", hush, true);
    };
  }, [isOpen]);

  useEffect(() => { if (success) doneRef.current?.focus({ preventScroll: true }); }, [success]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const f = new FormData(e.currentTarget);
    const v = { name: String(f.get("name") || "").trim(), email: String(f.get("email") || "").trim(), message: String(f.get("message") || "").trim() };
    const bad: Partial<Record<Field, string>> = {};
    if (!v.name) bad.name = "Tell me your name.";
    if (!EMAIL.test(v.email)) bad.email = "Add an email I can reply to.";
    if (!v.message) bad.text = "Tell me a little about what you need.";
    setErrs(bad);
    const firstBad = FIELDS.find((k) => bad[k]);
    if (firstBad) { inputs[firstBad].current?.focus(); return; }
    await submit(v);
  };

  const invalid = (k: Field) => (errs[k] ? true : undefined);

  return createPortal(
    <div
      ref={bellRef}
      className={`bell${phase === "on" ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bell-title"
      hidden={phase === "off"}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }} // a click on the dark area closes it
    >
      <div className={`bell-card${lastKind === "call" ? " call" : ""}`}>
        <button type="button" className="bell-x" aria-label="Close the form" onClick={onClose}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        </button>
        <div className="bell-side">
          {/* the kundi: a brass ring on a studded door panel. The ring (.bell-ring) knocks twice as the form opens */}
          <svg className="bell-knock" viewBox="0 0 120 150" aria-hidden="true"><rect x="4" y="4" width="112" height="142" rx="7" fill="#2A3875" stroke="#4455A0" strokeWidth="3" /><g fill="#F3B33D" stroke="#7A4A12" strokeWidth="2"><circle cx="20" cy="20" r="4.5" /><circle cx="46.7" cy="20" r="4.5" /><circle cx="73.3" cy="20" r="4.5" /><circle cx="100" cy="20" r="4.5" /><circle cx="20" cy="130" r="4.5" /><circle cx="46.7" cy="130" r="4.5" /><circle cx="73.3" cy="130" r="4.5" /><circle cx="100" cy="130" r="4.5" /></g><g className="bell-ring"><circle cx="60" cy="80" r="29" fill="none" stroke="#7A4A12" strokeWidth="10.5" /><circle cx="60" cy="80" r="29" fill="none" stroke="#F3B33D" strokeWidth="6" /><path d="M38 96a27 27 0 0 0 14 11" fill="none" stroke="#FFE7B0" strokeWidth="2.2" strokeLinecap="round" /></g><g fill="#F3B33D" stroke="#7A4A12" strokeWidth="2"><circle cx="73.0" cy="50.0" r="6.2" /><circle cx="69.2" cy="59.2" r="6.2" /><circle cx="60.0" cy="63.0" r="6.2" /><circle cx="50.8" cy="59.2" r="6.2" /><circle cx="47.0" cy="50.0" r="6.2" /><circle cx="50.8" cy="40.8" r="6.2" /><circle cx="60.0" cy="37.0" r="6.2" /><circle cx="69.2" cy="40.8" r="6.2" /></g><circle cx="60" cy="50" r="12" fill="#F3B33D" stroke="#7A4A12" strokeWidth="2.5" /><circle cx="60" cy="50" r="4.5" fill="#7A4A12" /></svg>
          <svg className="bell-say" viewBox="0 0 60 54" aria-hidden="true"><path d="M8 4h44a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H27l-11 11v-11H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z" fill="#F3B33D" stroke="#7A4A12" strokeWidth="2.5" strokeLinejoin="round" /><path d="M14 15h32M14 23h32M14 31h18" fill="none" stroke="#7A4A12" strokeWidth="2.5" strokeLinecap="round" /></svg>
          <h2 id="bell-title">{t.title}</h2>
          {t.sub && <p className="bell-sub">{t.sub}</p>}
        </div>
        <div className="bell-main">
          <form ref={formRef} className="bell-form" noValidate hidden={success} onSubmit={onSubmit}>
            <label htmlFor="bell-name">Full name</label>
            <input ref={inputs.name} id="bell-name" name="name" type="text" autoComplete="name" placeholder="Your name" aria-describedby="bell-name-err" aria-invalid={invalid("name")} required />
            <p className="bell-msg" id="bell-name-err" aria-live="polite">{errs.name}</p>
            <label htmlFor="bell-email">Email</label>
            <input ref={inputs.email} id="bell-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" aria-describedby="bell-email-err" aria-invalid={invalid("email")} required />
            <p className="bell-msg" id="bell-email-err" aria-live="polite">{errs.email}</p>
            <label htmlFor="bell-text">What can I help with?</label>
            <textarea ref={inputs.text} id="bell-text" name="message" rows={4} placeholder="A bit about your project, your timeline, and what you are looking for" aria-describedby="bell-text-err" aria-invalid={invalid("text")} required />
            <p className="bell-msg" id="bell-text-err" aria-live="polite">{errs.text}</p>
            <div className="bell-row">
              <button type="submit" className="hv-btn gold" disabled={sending}>{sending ? "Sending" : "Send message"}</button>
              <button type="button" className="hv-btn bell-no" onClick={onClose}>{t.no}</button>
            </div>
            <p className="bell-msg" aria-live="polite">{error ? FAIL : ""}</p>
          </form>
          <div className="bell-done" hidden={!success}>
            <h3 ref={doneRef} tabIndex={-1}>{t.done}</h3>
            <p className="bell-thanks">Thank you, {firstName}. I will get back to you soon.</p>
            <button type="button" className="hv-btn bell-home" onClick={onClose}>Keep roaming the courtyard</button>
          </div>
        </div>
      </div>
    </div>,
    container,
  );
}
