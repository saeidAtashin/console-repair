"use client";

import { useState } from "react";

type Props = {
  code: string;
};

export default function Gta6CopyCode({ code }: Props) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className="rounded-full border border-white/15 px-3 py-1 text-xs font-bold text-zinc-200 transition hover:border-fuchsia-300/40"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1500);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? "کپی شد" : "کپی کد"}
    </button>
  );
}
