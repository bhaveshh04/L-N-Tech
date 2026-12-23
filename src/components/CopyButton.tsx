"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    } catch {
      /* clipboard blocked: the text stays visible and selectable */
    }
  }

  return (
    <button type="button" className="copy" onClick={copy} aria-label={`Copy ${text}`}>
      {done ? "COPIED" : "COPY"}
    </button>
  );
}
