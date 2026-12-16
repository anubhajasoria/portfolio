"use client";

import { useState } from "react";
import ContactModal from "../ContactModal";

// The resume's "Get in touch" button and the main site's contact form it opens.
export default function ContactButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="rv-btn rv-btn-line" onClick={() => setOpen(true)}>Get in touch</button>
      <ContactModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
