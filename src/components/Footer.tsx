"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { site } from "@/lib/content";

export function Footer() {
  const services = usePathname().startsWith("/services");

  if (services) {
    return (
      <footer className="bg-slate text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[18px] px-5 py-10 text-[13px] md:flex-row md:items-center md:justify-between md:gap-7 md:px-6 md:py-14 md:text-sm">
          <Logo variant="light" className="w-[240px] md:w-[280px]" />
          <p>{site.domain}</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-slate text-white">
      <div className="mx-auto hidden max-w-[1280px] gap-10 px-6 pb-8 pt-[72px] md:grid md:grid-cols-4">
        <Logo variant="light" className="w-[260px] max-w-full" />
        <div className="flex flex-col text-sm">
          <strong className="pb-2">Company</strong>
          <Link href="/#about" className="py-[11px] text-white">
            About
          </Link>
          <Link href="/#process" className="py-[11px] text-white">
            How we work
          </Link>
          <Link href="/#sectors" className="py-[11px] text-white">
            Sectors
          </Link>
        </div>
        <div className="flex flex-col text-sm">
          <strong className="pb-2">Services</strong>
          <Link href="/services#strategic-sourcing" className="py-[11px] text-white">
            Strategic sourcing
          </Link>
          <Link href="/services#supply-of-goods" className="py-[11px] text-white">
            Supply of goods
          </Link>
          <Link href="/services#logistics-and-delivery" className="py-[11px] text-white">
            Logistics and delivery
          </Link>
        </div>
        <div className="text-sm">
          <strong>Contact</strong>
          <p className="pt-4">
            {site.phones.map((phone) => (
              <a key={phone.tel} href={`tel:${phone.tel}`} className="block text-white">
                {phone.display}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="text-white">
              {site.email}
            </a>
            <br />
            {site.address}
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-col gap-[22px] px-5 pt-11 text-sm md:hidden">
        <Logo variant="light" className="w-[240px]" />
        <p>
          {site.phones.map((phone) => (
            <a key={phone.tel} href={`tel:${phone.tel}`} className="block text-white">
              {phone.display}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="text-white">
            {site.email}
          </a>
          <br />
          {site.address}
        </p>
      </div>

      <div className="mx-auto mt-[22px] max-w-[1280px] px-5 pb-8 text-xs md:mt-0 md:px-6 md:text-[13px]">
        <div className="border-t border-slate-mid pt-[18px] md:pt-6">
          © 2026 Smon Procurement · {site.domain}
        </div>
      </div>
    </footer>
  );
}
