"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { SiteContent } from "@/content/content";
import { tick } from "./haptics";
import { ArrowIcon, tabIcons } from "./icons";
import ShareButton from "./ShareButton";
import PullToReboot from "./PullToReboot";

/** Sections that don't exist yet, mapped to the tab that will hold them. */
const FALLBACK: Record<string, string> = { reserve: "contact", changelog: "training", compare: "specs" };
const MOBILE = "(max-width: 767px)";

/**
 * Phone-only app shell. The page is still one server-rendered document (every
 * section stays linkable and indexable); on phones each tab shows one
 * `[data-screen]` group, remembers its own scroll position, and switches with a
 * view transition. The back button walks back through tabs. Without JS the tab
 * bar degrades to anchor links into the long page.
 */
export default function AppShell({ c }: { c: SiteContent }) {
  const { app } = c;
  const ids = app.tabs.map((t) => t.id);
  const [tab, setTab] = useState("home");
  const [pill, setPill] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const tabRef = useRef("home");
  const scrolls = useRef<Record<string, number>>({});
  const isApp = () => document.documentElement.hasAttribute("data-app");

  const tabFor = useCallback(
    (hash: string) => {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      if (!id) return { tab: "home", target: null };
      if (ids.includes(id)) return { tab: id, target: null };
      const el = document.getElementById(id);
      const screen = el?.closest<HTMLElement>("[data-screen]")?.dataset.screen;
      return { tab: screen ?? FALLBACK[id] ?? "home", target: screen ? el : null };
    },
    // ids is derived from static content
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // `flush` renders the tab bar synchronously so a view transition captures it; not allowed inside effects.
  const show = useCallback((next: string, target: HTMLElement | null, flush = true) => {
    const root = document.documentElement;
    document.querySelectorAll<HTMLElement>("[data-screen]").forEach((s) => {
      s.toggleAttribute("data-active", s.dataset.screen === next);
    });
    root.dataset.tab = next;
    if (flush) flushSync(() => setTab(next));
    else setTab(next);
    if (target) target.scrollIntoView({ block: "start" });
    else window.scrollTo(0, scrolls.current[next] ?? 0);
  }, []);

  const go = useCallback(
    (next: string, { push = true, target = null as HTMLElement | null } = {}) => {
      const prev = tabRef.current;
      if (next === prev && !target) {
        // Tapping the current tab scrolls it to the top, like a native app.
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      scrolls.current[prev] = window.scrollY;
      tabRef.current = next;
      if (push) history.pushState(null, "", next === "home" ? location.pathname : `#${next}`);
      const root = document.documentElement;
      root.dataset.nav = ids.indexOf(next) >= ids.indexOf(prev) ? "fwd" : "back";
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (document.startViewTransition && !reduced) document.startViewTransition(() => show(next, target));
      else show(next, target);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [show],
  );

  // Enter / leave app mode with the viewport.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const root = document.documentElement;
    const sync = () => {
      if (mq.matches) {
        root.dataset.app = "";
        const { tab: t, target } = tabFor(location.hash);
        tabRef.current = t;
        show(t, target, false);
      } else {
        delete root.dataset.app;
        delete root.dataset.tab;
        document.querySelectorAll("[data-screen]").forEach((s) => s.removeAttribute("data-active"));
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [tabFor, show]);

  // Back/forward between tabs.
  useEffect(() => {
    const onPop = () => {
      if (!isApp()) return;
      const { tab: t, target } = tabFor(location.hash);
      go(t, { push: false, target });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [go, tabFor]);

  // In-page links (#specs, /en#reserve…) switch tabs instead of jumping into a hidden screen.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!isApp() || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (link?.pathname.includes("/field-tests/")) {
        tick();
        try {
          sessionStorage.setItem("th01:from-app", "1");
        } catch {}
        return;
      }
      const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
      e.preventDefault();
      tick();
      const { tab: t, target } = tabFor(a.hash);
      go(t, { target });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [go, tabFor]);

  // "Reserve a slot" pill: after the hero, never on the contact tab.
  useEffect(() => {
    const update = () => setPill(tabRef.current !== "contact" && (tabRef.current !== "home" || window.scrollY > window.innerHeight * 0.75));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [tab]);

  useEffect(() => {
    let t = 0;
    const onToast = (e: Event) => {
      setToast((e as CustomEvent<string>).detail);
      window.clearTimeout(t);
      t = window.setTimeout(() => setToast(null), 2200);
    };
    window.addEventListener("th01:toast", onToast);
    return () => window.removeEventListener("th01:toast", onToast);
  }, []);

  return (
    <>
      <div className="app-bar">
        <a href="#home" className="app-bar__brand">
          <b>{c.identity.model}</b>
          <span>{c.identity.name}</span>
        </a>
        <span className="app-bar__status">
          <i aria-hidden="true" />
          {app.status}
        </span>
        <ShareButton label={app.share} text={app.shareText} copied={app.copied} className="app-icon-btn" />
      </div>

      <a href="#contact" className="app-reserve" data-show={pill ? "" : undefined} tabIndex={pill ? undefined : -1} aria-hidden={pill ? undefined : true}>
        <span>{app.reserve}</span>
        <ArrowIcon />
      </a>

      <nav className="app-tabs" aria-label={app.tabsLabel}>
        {app.tabs.map((t) => (
          <a key={t.id} href={`#${t.id}`} aria-current={tab === t.id ? "page" : undefined}>
            {tabIcons[t.id]}
            <span>{t.label}</span>
          </a>
        ))}
      </nav>

      <PullToReboot L={app.reboot} />

      <p className="app-toast" role="status" aria-live="polite" data-show={toast ? "" : undefined}>
        {toast}
      </p>
    </>
  );
}
