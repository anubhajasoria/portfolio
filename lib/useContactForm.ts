"use client";

import { track } from "./metrics";
import { useCallback, useState } from "react";

export type ContactMessage = { name: string; email: string; message: string };

// Sends the contact form to /api/contact. Both forms use it: ContactModal on the main site
// and BellModal in the haveli, so a message from either arrives the same way.
// submit resolves true when the message went through. error holds the server's reason when it did not.
export function useContactForm() {
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("there");

  const submit = useCallback(async (v: ContactMessage) => {
    const name = v.name.trim(), email = v.email.trim(), message = v.message.trim();
    setFirstName(name.split(/\s+/)[0] || "there");
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to send message");
      }
      setSuccess(true);
      track("generate_lead");
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message");
      return false;
    } finally {
      setSending(false);
    }
  }, []);

  const reset = useCallback(() => {
    setSending(false);
    setSuccess(false);
    setFirstName("there");
    setError(null);
  }, []);

  return { submit, reset, sending, success, error, firstName };
}
