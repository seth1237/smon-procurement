"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/content";

export function MobileBottomNav() {
  const home = usePathname() === "/";
  const quote = home ? "#contact" : "/#contact";

  return (
    <nav className="mobile-bottom-nav" aria-label="Quick contact">
      <a href={`tel:${site.phones[0].tel}`} className="px-1 py-[18px] text-white">
        Call
      </a>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="border-l border-[#353D43] px-1 py-[18px] text-white"
      >
        WhatsApp
      </a>
      <Link href={quote} className="bg-red px-1 py-[18px] text-white">
        Get a quote
      </Link>
    </nav>
  );
}
