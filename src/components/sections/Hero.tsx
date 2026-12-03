import Link from "next/link";
import { site } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section className="bg-slate text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-5 pb-[72px] pt-10 md:flex-row md:flex-wrap md:items-center md:gap-12 md:px-6 md:pb-[136px] md:pt-[72px]">
        <Reveal className="flex min-w-0 flex-[1_1_460px] flex-col gap-5 md:gap-7">
          <h1 className="text-[38px] leading-[1.12] md:text-[clamp(42px,5.2vw,72px)] md:leading-[1.06]">
            Your procurement.
            <br />
            Our responsibility.
          </h1>
          <div className="accent-bar" />
          <p className="max-w-[480px] text-base text-[#E3ECF1] md:text-lg">{site.description}</p>
          <img
            src="/illustrations/yard.svg"
            alt="Illustration of a supply yard with warehouse, containers, delivery truck and palletised goods"
            className="block h-auto w-full md:hidden"
          />
          <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">
            <Link
              href="/#contact"
              className="btn-motion bg-red px-7 py-[15px] text-center font-semibold text-white md:py-4"
            >
              Send your requirement
            </Link>
            <Link
              href="/services"
              className="btn-motion border border-white px-7 py-3.5 text-center font-semibold text-white md:py-[15px]"
            >
              Explore services
            </Link>
          </div>
        </Reveal>
        <Reveal delay={140} className="hidden min-w-0 flex-[1_1_540px] md:block">
          <img
            src="/illustrations/yard.svg"
            alt="Illustration of a supply yard with warehouse, containers, delivery truck and palletised goods"
            className="block h-auto w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
