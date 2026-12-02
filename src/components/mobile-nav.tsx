"use client";

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/content/site";

const emptySubscribe = () => () => {};

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const toggle = toggleRef.current;
    const shell = document.querySelector<HTMLElement>(".site-shell");
    const skipLink = document.querySelector<HTMLElement>(".skip-link");
    if (shell) shell.setAttribute("inert", "");
    if (skipLink) skipLink.setAttribute("inert", "");

    // Wait one animation frame so visibility: visible is flushed before focusing
    const rafId = requestAnimationFrame(() => {
      closeRef.current?.focus();
    });

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }

      if (e.key === "Tab" && navRef.current) {
        const focusable = navRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!navRef.current.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    function onResize() {
      if (toggle?.getClientRects().length === 0) close();
    }

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    onResize();

    return () => {
      cancelAnimationFrame(rafId);
      if (shell) shell.removeAttribute("inert");
      if (skipLink) skipLink.removeAttribute("inert");
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";

      requestAnimationFrame(() => {
        if (!toggle?.isConnected) return;
        if (toggle.getClientRects().length) {
          toggle.focus();
        } else {
          const currentLink = document.querySelector<HTMLElement>('.site-nav a[aria-current="page"]');
          (currentLink ?? document.querySelector<HTMLElement>(".site-nav a"))?.focus();
        }
      });
    };
  }, [open, close]);

  const panel = open ? (
    <>
      <div className="mobile-backdrop" onClick={close} aria-hidden="true" />
      <div
        ref={navRef}
        id="mobile-nav"
        className="mobile-panel mobile-panel--open"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
      >
        <button
          ref={closeRef}
          type="button"
          className="mobile-panel__close"
          onClick={close}
          aria-label="Close menu"
        >
          <span aria-hidden="true">&times;</span>
        </button>
        <nav aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {siteContent.navigation.map((item) => {
              const isCurrent =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <a
          className="button button--primary mobile-book-btn"
          href={siteContent.links.booksyBusiness}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book Appointment on Booksy (opens in new tab)"
        >
          Book Appointment
        </a>
      </div>
    </>
  ) : null;

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="mobile-toggle"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label="Open menu"
        aria-hidden={open || undefined}
        tabIndex={open ? -1 : 0}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={`hamburger ${open ? "hamburger--open" : ""}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      {mounted && panel ? createPortal(panel, document.body) : null}
    </>
  );
}
