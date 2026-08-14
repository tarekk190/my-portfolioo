"use client";

import { useSyncExternalStore } from "react";

function subscribe(breakpoint: number, callback: () => void) {
  const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getServerSnapshot() {
  return false;
}

export function useIsMobile(breakpoint = 768) {
  return useSyncExternalStore(
    (callback) => subscribe(breakpoint, callback),
    () => window.matchMedia(`(max-width: ${breakpoint}px)`).matches,
    getServerSnapshot
  );
}
