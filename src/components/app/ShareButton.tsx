"use client";

import { tick } from "./haptics";
import { ShareIcon } from "./icons";

/** Native share sheet where available; otherwise copies the link and shows a toast. */
export default function ShareButton({
  label,
  text,
  copied,
  className,
  showLabel = false,
}: {
  label: string;
  text: string;
  copied: string;
  className?: string;
  showLabel?: boolean;
}) {
  async function share() {
    tick();
    const url = `${location.origin}${location.pathname}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, text, url });
      } catch {
        /* dismissed */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      window.dispatchEvent(new CustomEvent("th01:toast", { detail: copied }));
    } catch {
      /* clipboard blocked: nothing useful to do */
    }
  }

  return (
    <button type="button" className={className} onClick={share} aria-label={showLabel ? undefined : label}>
      <ShareIcon />
      {showLabel && <span>{label}</span>}
    </button>
  );
}
