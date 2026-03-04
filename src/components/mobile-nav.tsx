"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { siteContent } from "@/content/site";

export function MobileNav() {
    const [open, setOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const navRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const close = useCallback(() => {
        setOpen(false);
        toggleRef.current?.focus();
    }, []);

    useEffect(() => {
        if (!open) return;

        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") close();

            if (e.key === "Tab" && navRef.current) {
                const focusable = navRef.current.querySelectorAll<HTMLElement>(
                    'a, button, [tabindex]:not([tabindex="-1"])'
                );
                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        }

        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, close]);

    const panel = (
        <>
            {open && (
                <div className="mobile-backdrop" onClick={close} aria-hidden="true" />
            )}
            <div
                ref={navRef}
                id="mobile-nav"
                className={`mobile-panel ${open ? "mobile-panel--open" : ""}`}
                role="dialog"
                aria-modal={open}
                aria-label="Navigation"
            >
                <button
                    className="mobile-panel__close"
                    onClick={close}
                    aria-label="Close menu"
                >
                    <span aria-hidden="true">&times;</span>
                </button>
                <nav aria-label="Mobile navigation">
                    <ul className="mobile-nav-list">
                        {siteContent.navigation.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} onClick={close}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <a
                    className="button button--primary mobile-book-btn"
                    href={siteContent.links.booksyBusiness}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Book Appointment
                </a>
            </div>
        </>
    );

    return (
        <>
            <button
                ref={toggleRef}
                className="mobile-toggle"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((prev) => !prev)}
            >
                <span className={`hamburger ${open ? "hamburger--open" : ""}`}>
                    <span />
                    <span />
                    <span />
                </span>
            </button>

            {mounted ? createPortal(panel, document.body) : null}
        </>
    );
}
