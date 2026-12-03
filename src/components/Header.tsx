"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { site } from "@/lib/content";

const menu = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/#about" },
  { label: "How we work", href: "/#process" },
  { label: "Sectors", href: "/#sectors" },
];

function MenuIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const services = pathname.startsWith("/services");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {!services && (
        <div className="hidden bg-charcoal text-[13px] text-white md:block">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-6 py-2.5">
            <span>{site.tagline}</span>
            <span className="flex flex-wrap items-center gap-x-4">
              {site.phones.map((phone) => (
                <a key={phone.tel} href={`tel:${phone.tel}`}>
                  {phone.display}
                </a>
              ))}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </span>
          </div>
        </div>
      )}

      <header
        className={`sticky top-0 z-30 border-b bg-white transition-shadow duration-300 ${
          scrolled ? "border-line shadow-[0_10px_30px_rgba(14,38,52,0.08)]" : "border-line md:border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 md:px-6 md:py-5">
          <Logo className={services ? "w-[168px] md:w-[230px]" : "w-[168px] md:w-[220px]"} />

          {services ? (
            <nav className="hidden flex-wrap items-center gap-7 text-sm font-medium md:flex">
              <Link href="/" className="py-3 text-ink">
                Home
              </Link>
              <Link href="/services" aria-current="page" className="py-3 text-ink">
                Services
              </Link>
              <Link href="/#contact" className="btn-motion bg-red px-[22px] py-[13px] font-semibold text-white">
                Request a quote
              </Link>
            </nav>
          ) : (
            <nav className="hidden flex-wrap items-center gap-8 text-sm font-medium md:flex">
              <Link href="/#about" className="py-3 text-ink">
                About
              </Link>
              <Link href="/services" className="py-3 text-ink">
                Services
              </Link>
              <Link href="/#process" className="py-3 text-ink">
                How we work
              </Link>
              <Link href="/#sectors" className="py-3 text-ink">
                Sectors
              </Link>
              <Link href="/#contact" className="btn-motion bg-red px-[22px] py-3 font-semibold text-white">
                Request a quote
              </Link>
            </nav>
          )}

          <button
            type="button"
            className="grid h-11 w-11 place-items-center bg-red text-white md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-slate text-white md:hidden">
          <div className="flex items-center justify-between px-5 py-3.5">
            <Logo variant="light" className="w-[168px]" />
            <button
              type="button"
              className="grid h-11 w-11 place-items-center bg-red text-white"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>
          <nav className="flex flex-col px-5 pt-7 font-[family-name:var(--font-questrial)] text-[28px]">
            {menu.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="border-b border-slate-mid py-[18px]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-[18px] px-5 pb-8 pt-6">
            <p className="text-sm leading-[1.8]">
              {site.phones.map((phone) => (
                <a key={phone.tel} href={`tel:${phone.tel}`} className="block text-white">
                  {phone.display}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="text-white">
                {site.email}
              </a>
            </p>
            <Link
              href="/#contact"
              className="btn-motion bg-red py-4 text-center font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Request a quote
            </Link>
            <p className="text-center text-xs">{site.tagline}</p>
          </div>
        </div>
      )}
    </>
  );
}
