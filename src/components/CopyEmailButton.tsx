"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./PlatformIcons";

export default function CopyEmailButton({ email = "nebron@zenuxs.in" }: { email?: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
    >
      {copied ? (
        <>
          <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
          Copied {email}
        </>
      ) : (
        <>
          <CopyIcon className="h-3.5 w-3.5" />
          Copy Email
        </>
      )}
    </button>
  );
}
