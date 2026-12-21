"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function EmailOptions({ retreat = false }: { retreat?: boolean }) {
  const [message, setMessage] = useState("");
  const subject = retreat ? "Retreat in Muskoka" : "Living from Wholeness";
  const gmail = new URLSearchParams({view:"cm", fs:"1", to:site.email, su:subject});

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Select the address below and copy it manually.");
    }
  }

  return (
    <details className="email-options" onToggle={event => {
      if (!event.currentTarget.open) setMessage("");
    }}>
      <summary className={retreat ? "button" : "contact-email"}>
        {retreat ? "Express your interest" : site.email}
      </summary>
      <div className="email-actions">
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}`}>Open mail app</a>
        <a href={`https://mail.google.com/mail/?${gmail}`} target="_blank" rel="noopener noreferrer">Open Gmail</a>
        <button type="button" onClick={copy}>Copy email address</button>
      </div>
      <div role="status">{message}</div>
      {message.startsWith("Select") && <input aria-label="Email address" readOnly value={site.email} onFocus={e => e.target.select()} />}
    </details>
  );
}
