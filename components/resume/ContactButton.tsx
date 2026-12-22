"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
const ContactModal = dynamic(() => import("../ContactModal"));

// The resume's "Get in touch" button and the main site's contact form it opens.
export default function ContactButton({ className = "rv-btn rv-btn-line" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (open || !loaded) return;
    const timer = window.setTimeout(() => setLoaded(false), 600);
    return () => window.clearTimeout(timer);
  }, [loaded, open]);
  return (
    <>
      <button type="button" className={className} onClick={() => { setLoaded(true); setOpen(true); }}>Get in touch</button>
      {loaded && <ContactModal open={open} onClose={() => setOpen(false)} />}
    </>
  );
}
