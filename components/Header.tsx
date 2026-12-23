"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-500 ${scrolled || open ? "bg-ink" : "bg-transparent"}`}>
      <div className="wrap flex h-19 items-center justify-between">
        <Link href="/" aria-label="Noorwood home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((n) => {
            const on = pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={on ? "page" : undefined}
                className={`py-2 underline decoration-2 underline-offset-8 transition-colors duration-300 ${on ? "decoration-noor" : "decoration-transparent hover:decoration-white/60"}`}
              >
                {n.label}
              </Link>
            );
          })}
          <Link href="/contact" className="rounded-full bg-white px-5 py-2.5 font-medium text-ink transition-colors duration-300 hover:bg-noor">
            Order a piece
          </Link>
        </nav>
        <button type="button" className="-mr-2.5 grid h-11 w-11 place-items-center md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="wrap flex h-[calc(100dvh-4.75rem)] flex-col bg-ink pt-6 md:hidden">
          {[...nav, { href: "/contact", label: "Order a piece" }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-white/15 py-5 font-display text-4xl font-semibold tracking-tight">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
