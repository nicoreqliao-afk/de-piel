"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { navLinks, site, waLink } from "@/lib/content";
import { IconWhatsApp, IconMenu, IconClose, IconPhone, IconInstagram } from "./icons";
import Wordmark from "./Wordmark";

export default function Navbar({ wa }: { wa?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const href = wa ?? waLink();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-graphite-950/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between sm:h-20">
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${site.name} inicio`}
        >
          <span className="relative flex shrink-0 items-center">
            <span
              aria-hidden
              className="absolute -inset-2 -z-10 rounded-full bg-gold-400/15 blur-md"
            />
            <Image
              src="/images/logo-mark.png"
              alt={`${site.name} emblema`}
              width={677}
              height={393}
              priority
              className="h-9 w-auto drop-shadow-[0_2px_10px_rgba(205,162,74,0.35)]"
            />
          </span>
          <Wordmark />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden sm:inline-flex"
          >
            <IconWhatsApp className="h-4 w-4" />
            Agendar hora
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Fondo oscurecido tras el menú móvil */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 -z-10 bg-graphite-950/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Menú móvil */}
      <div className={open ? "pointer-events-auto lg:hidden" : "pointer-events-none lg:hidden"}>
        <div
          className={`container-x overflow-hidden transition-all duration-300 ${
            open ? "max-h-[34rem] pb-6 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-0.5 rounded-3xl border border-white/10 bg-graphite-950/95 p-3 shadow-card backdrop-blur-xl">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3.5 font-display text-lg font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-gold-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              <IconWhatsApp className="h-4 w-4" />
              Agendar por WhatsApp
            </a>
            <div className="mt-3 flex items-center justify-center gap-5 border-t border-white/10 pt-3 text-xs text-white/50">
              <span className="inline-flex items-center gap-1.5">
                <IconPhone className="h-3.5 w-3.5 text-gold-300" />
                {site.phoneDisplay}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconInstagram className="h-3.5 w-3.5 text-gold-300" />@
                {site.instagram}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
