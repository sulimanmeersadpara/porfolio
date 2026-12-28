"use client";

import { useState } from "react";
import { FaCheck, FaCopy } from "react-icons/fa";

export default function CopyEmail({ email, className }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked: the address is printed right beside this button
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
