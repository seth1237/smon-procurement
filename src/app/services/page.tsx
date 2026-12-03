import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description: "Take a single service or hand us the whole procurement cycle.",
};

const order = [
  "strategic-sourcing",
  "supply-of-goods",
  "outsourced-procurement",
  "supplier-management",
  "logistics-and-delivery",
  "procurement-advisory",
];

const visuals: Record<string, { bg: string; src: string }> = {
  "strategic-sourcing": { bg: "bg-slate", src: "/illustrations/shelves.svg" },
  "supply-of-goods": { bg: "bg-red", src: "/illustrations/boxes.svg" },
  "outsourced-procurement": { bg: "bg-soft", src: "/illustrations/shelves.svg" },
  "supplier-management": { bg: "bg-charcoal", src: "/illustrations/boxes.svg" },
  "logistics-and-delivery": { bg: "bg-slate", src: "/illustrations/truck.svg" },
  "procurement-advisory": { bg: "bg-soft", src: "/illustrations/yard.svg" },
};

export default function ServicesPage() {
  const ordered = order.map((id) => services.find((service) => service.id === id)!);

  return (
    <>
      <section className="bg-slate text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-12 px-5 py-10 md:px-6 md:py-16">
          <Reveal className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px] md:gap-[22px]">
            <h1 className="text-[38px] leading-[1.12] md:text-[clamp(42px,5.2vw,72px)] md:leading-[1.06]">
              Buy once, buy right.
            </h1>
            <div className="accent-bar" />
            <p className="max-w-[480px] text-base text-[#E3ECF1] md:text-lg">
              Take a single service or hand us the whole procurement cycle.
            </p>
          </Reveal>
          <Reveal delay={140} className="hidden min-w-0 flex-[1_1_460px] md:block">
            <img
              src="/illustrations/yard.svg"
              alt="Illustration of a supply yard"
              className="block h-auto w-full"
            />
          </Reveal>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-7 md:gap-0 md:px-6 md:py-20">
        {ordered.map((service, idx) => {
          const visual = visuals[service.id];
          const reverse = idx % 2 === 1;
          return (
            <Reveal
              as="section"
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 border border-line-2 md:flex md:scroll-mt-6 md:flex-wrap md:items-center md:gap-14 md:border-x-0 md:border-t-0 md:border-line-2 md:py-10 ${
                reverse ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={`p-3.5 md:min-w-0 md:flex-[1_1_420px] md:p-6 ${visual.bg}`}>
                <img
                  src={visual.src}
                  alt=""
                  className="block h-[170px] w-full object-contain md:h-[300px]"
                />
              </div>
              <div className="flex flex-col gap-3 p-5 md:min-w-0 md:flex-[1_1_420px] md:gap-4 md:p-0">
                <h2 className="text-[25px] md:text-[38px]">{service.title}</h2>
                <p className="md:text-lg">{service.body}</p>
                <p className="text-sm text-[#444444] md:text-base">
                  <strong>You get:</strong> {service.youGet}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <section className="bg-red text-white">
        <Reveal className="mx-auto flex max-w-[1280px] flex-col gap-[18px] px-5 py-12 md:flex-row md:items-center md:justify-between md:gap-6 md:px-6 md:py-20">
          <h2 className="text-[29px] md:text-[clamp(32px,4vw,48px)]">Have a list ready?</h2>
          <Link
            href="/#contact"
            className="btn-motion bg-white px-7 py-[15px] text-center font-bold text-red md:py-4"
          >
            Send your requirement
          </Link>
        </Reveal>
      </section>
    </>
  );
}
