/** Short vibration on supported devices (Android). No-op elsewhere and with reduced motion. */
export function tick(ms = 8) {
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    navigator.vibrate(ms);
  } catch {
    /* ignored */
  }
}
