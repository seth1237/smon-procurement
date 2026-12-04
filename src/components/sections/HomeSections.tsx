import Link from "next/link";
import { Suspense } from "react";
import { quickActions, sectors, services, steps, valuePoints, site } from "@/lib/content";
import { RfqForm } from "@/components/RfqForm";
import { Reveal } from "@/components/Reveal";

const featuredVisuals: Record<string, { bg: string; src: string; alt: string }> = {
  "strategic-sourcing": {
    bg: "bg-slate",
    src: "/illustrations/shelves.svg",
    alt: "",
  },
  "supply-of-goods": {
    bg: "bg-red",
    src: "/illustrations/boxes.svg",
    alt: "",
  },
  "logistics-and-delivery": {
    bg: "bg-charcoal",
    src: "/illustrations/truck.svg",
    alt: "",
  },
};

const sectorIcons = [
  <path key="g" d="M3 10l9-6 9 6H3zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" />,
  <>
    <circle key="c" cx="12" cy="12" r="9" />
    <path key="p" d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
  </>,
  <path key="e" d="M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 3 9 3 12 0v-5M22 9v6" />,
  <path key="f" d="M3 21V10l6 4v-4l6 4V4h5v17H3zM7 18h2M12 18h2M17 18h1" />,
  <path key="b" d="M4 21V4h10v17M14 9h6v12M3 21h18M7 8h4M7 12h4M7 16h4M17 13h1M17 17h1" />,
];

const mobileQuick = [
  { title: "Request a quote", body: "Send us your list", href: "/?intent=quote#contact" },
  { title: "Outsource buying", body: "We run your procurement desk", href: "/?intent=outsource#contact" },
  { title: "Become a supplier", body: "Register your interest", href: "/?intent=supplier#contact" },
];

const mobileFeaturedCopy: Record<string, string> = {
  "strategic-sourcing": "Market search, quotations and negotiation for the right value.",
  "supply-of-goods": "Office, IT, industrial and general supplies to clear specifications.",
  "logistics-and-delivery": "Transport, receipt and inspection at your premises.",
};

const mobileSteps = [
  "Share your list, specifications, budget and date.",
  "We approach suitable suppliers and compare offers.",
  "See the options and our recommendation, then decide.",
  "We follow through to receipt and sign-off.",
];

function SectorIcon({ index, className }: { index: number; className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF5C7F"
      strokeWidth="1.5"
    >
      {sectorIcons[index]}
    </svg>
  );
}

export function QuickActions() {
  return (
    <div className="relative z-10">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
      <Reveal className="-mt-9 border-t-4 border-red bg-white shadow-[0_16px_40px_rgba(14,38,52,0.16)] md:-mt-[72px] md:border-t-[5px] md:shadow-[0_24px_60px_rgba(14,38,52,0.16)]">
        <div className="md:grid md:grid-cols-3">
          <div className="md:hidden">
            {mobileQuick.map((item, idx) => (
              <Link
                key={item.title}
                href={item.href}
                className={`flex items-center justify-between gap-3 px-5 py-[18px] text-ink ${
                  idx < mobileQuick.length - 1 ? "border-b border-line" : ""
                }`}
              >
                <span>
                  <strong className="block">{item.title}</strong>
                  <span className="text-[13px] text-muted-2">{item.body}</span>
                </span>
                <span aria-hidden="true" className="text-xl text-red">
                  →
                </span>
              </Link>
            ))}
          </div>
          {quickActions.map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              className={`hidden flex-col gap-1.5 px-8 py-8 text-ink md:flex ${
                idx < quickActions.length - 1 ? "border-r border-line" : ""
              }`}
            >
              <h3 className="text-[23px]">{item.title}</h3>
              <span className="text-sm text-muted-2">{item.body}</span>
              <span className="font-semibold text-red">{item.cta}</span>
            </Link>
          ))}
        </div>
      </Reveal>
      </div>
    </div>
  );
}

export function ValueSection() {
  return (
    <Reveal as="section" id="about" className="scroll-mt-20 bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-5 py-16 md:flex-row md:flex-wrap md:items-center md:gap-[72px] md:px-6 md:py-32">
        <div className="min-w-0 flex-[1_1_460px] bg-soft p-4 md:p-8">
          <img
            src="/illustrations/shelves.svg"
            alt="Illustration of warehouse shelving stocked with cartons"
            className="block h-[220px] w-full object-contain md:h-auto md:max-h-[480px]"
          />
        </div>
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5 md:gap-6">
          <h2 className="section-title">
            One accountable partner between your need and your delivery.
          </h2>
          <p className="text-base text-muted md:text-[17px]">
            Buying well takes time: finding reliable suppliers, comparing like with like, handling
            paperwork and following up. Smon Procurement takes that load on.
          </p>
          <ul className="list-none p-0 text-sm font-medium md:text-base">
            {valuePoints.map((point, idx) => (
              <li
                key={point}
                className={`flex items-center gap-3.5 border-t border-line-2 py-3.5 md:gap-4 md:py-4 ${
                  idx === valuePoints.length - 1 ? "border-b" : ""
                }`}
              >
                <span className="h-[9px] w-[9px] shrink-0 bg-red md:h-2.5 md:w-2.5" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export function WhatWeDo() {
  const featured = services.filter((s) => s.featured);
  const rest = services.filter((s) => !s.featured);

  return (
    <Reveal as="section" className="bg-soft">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[22px] py-14 md:gap-12 md:px-6 md:py-28">
        <div className="flex items-center justify-between gap-5 px-5 md:items-end md:px-0">
          <h2 className="section-title">What we do</h2>
          <Link href="/services" className="hidden py-3 font-semibold md:inline">
            All services →
          </Link>
          <span className="text-[13px] text-muted-2 md:hidden">Swipe →</span>
        </div>

        <div className="services-scroll">
          {featured.map((service) => {
            const visual = featuredVisuals[service.id];
            return (
              <article key={service.id} className="card-hover flex flex-col bg-white">
                <div className={`${visual.bg} p-3.5 md:p-5`}>
                  <img
                    src={visual.src}
                    alt={visual.alt}
                    className="block h-40 w-full object-contain md:h-[230px]"
                  />
                </div>
                <div className="flex flex-col gap-2 p-5 md:gap-3.5 md:p-8">
                  <h3 className="text-[23px] md:text-[28px]">{service.title}</h3>
                  <p className="text-sm text-muted md:hidden">{mobileFeaturedCopy[service.id]}</p>
                  <p className="hidden text-muted md:block">{service.short}</p>
                  <Link href={`/services#${service.id}`} className="hidden py-2 font-semibold md:inline">
                    Read more →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mx-5 bg-white md:hidden">
          {rest.map((service, idx) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className={`flex justify-between px-5 py-[17px] text-ink ${
                idx < rest.length - 1 ? "border-b border-line" : ""
              }`}
            >
              {service.title}
              <span aria-hidden="true" className="text-red">
                →
              </span>
            </Link>
          ))}
        </div>

        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {rest.map((service) => (
            <div key={service.id} className="card-hover flex flex-col gap-2.5 bg-white p-8">
              <h3 className="text-[23px]">{service.title}</h3>
              <p className="text-[15px] text-muted">{service.short}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function HowWeWork() {
  return (
    <Reveal as="section" id="process" className="scroll-mt-20 bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[22px] px-5 py-16 md:flex-row md:flex-wrap md:items-start md:gap-[72px] md:px-6 md:py-32">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-8">
          <h2 className="section-title">From request to delivery</h2>
          <ol className="list-none p-0">
            {steps.map((step, idx) => (
              <li
                key={step.n}
                className={`flex gap-4 border-t border-line-2 py-[18px] md:gap-6 md:py-6 ${
                  idx === steps.length - 1 ? "md:border-b" : ""
                }`}
              >
                <span
                  className={`grid h-[42px] w-[42px] shrink-0 place-items-center font-semibold text-white md:h-[52px] md:w-[52px] ${
                    idx === steps.length - 1 ? "bg-red" : "bg-slate"
                  }`}
                >
                  {step.n}
                </span>
                <div>
                  <h3 className="text-xl md:text-[23px]">{step.title}</h3>
                  <p className="text-sm text-muted md:hidden">{mobileSteps[idx]}</p>
                  <p className="hidden text-muted md:block">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4 bg-slate p-[18px] md:gap-6 md:px-8 md:py-10">
          <img
            src="/illustrations/truck.svg"
            alt="Illustration of a delivery truck beside a shipping container"
            className="block h-auto w-full"
          />
          <div className="bg-white p-[18px] text-[13px] text-ink md:p-6 md:text-sm">
            <p className="pb-2.5 font-bold md:pb-3">Sample order status (illustration)</p>
            {[
              ["Quotes compared", "Done", false],
              ["Purchase order issued", "Done", false],
              ["Delivery and inspection", "In progress", true],
            ].map(([label, status, active]) => (
              <div
                key={label as string}
                className="flex justify-between gap-3 border-t border-line py-2.5 md:py-3"
              >
                <span>{label}</span>
                <span className={active ? "font-semibold text-red" : "font-semibold text-slate"}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function SectorsSection() {
  return (
    <Reveal as="section" id="sectors" className="scroll-mt-20 bg-charcoal text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[22px] px-5 py-14 md:gap-12 md:px-6 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title text-white">Sectors we serve</h2>
          <p className="hidden max-w-[420px] text-[#C5CDD2] md:block">
            Each sector buys differently. We shape sourcing around yours.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
          {sectors.map((sector, idx) => {
            const last = idx === sectors.length - 1;
            return (
              <div
                key={sector.title}
                className={`flex justify-between gap-3.5 border border-[#353D43] p-4 md:min-h-[200px] md:flex-col md:gap-8 md:p-7 ${
                  last
                    ? "col-span-2 min-h-0 flex-row items-center md:col-span-1 md:items-stretch"
                    : "min-h-[120px] flex-col"
                }`}
              >
                <SectorIcon index={idx} className="h-8 w-8 shrink-0 md:h-11 md:w-11" />
                <h3 className="text-[17px] leading-snug md:text-[23px] md:leading-[1.25]">
                  {sector.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}

export function HomeRfqSection() {
  return (
    <Reveal as="section" id="contact" className="scroll-mt-20">
      <div className="bg-red px-5 py-14 text-white md:hidden">
        <div className="flex flex-col gap-[18px]">
          <h2 className="text-[31px] leading-[1.18]">What do you need to buy?</h2>
          <p>Send the details and we will come back with next steps.</p>
          <Suspense fallback={null}>
            <RfqForm variant="mobile" />
          </Suspense>
        </div>
      </div>

      <div className="mx-auto hidden max-w-[1280px] px-6 py-32 md:block">
        <div className="flex flex-wrap shadow-[0_24px_60px_rgba(14,38,52,0.14)]">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px] bg-red p-[clamp(28px,4vw,56px)] text-white">
            <h2 className="text-[clamp(34px,4vw,52px)] leading-[1.1]">
              What do you need to buy?
            </h2>
            <p>Send the details and we will come back with next steps.</p>
            <p className="font-semibold">
              {site.phones.map((phone) => (
                <a key={phone.tel} href={`tel:${phone.tel}`} className="block text-white">
                  {phone.display}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="text-white">
                {site.email}
              </a>
            </p>
            <img
              src="/illustrations/boxes.svg"
              alt=""
              className="mt-auto block max-h-[260px] w-full object-contain"
            />
          </div>
          <div className="min-w-0 flex-[1_1_480px] bg-white p-[clamp(28px,4vw,56px)]">
            <Suspense fallback={null}>
              <RfqForm />
            </Suspense>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
