import { Hero } from "@/components/sections/Hero";
import {
  HomeRfqSection,
  HowWeWork,
  QuickActions,
  SectorsSection,
  ValueSection,
  WhatWeDo,
} from "@/components/sections/HomeSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <ValueSection />
      <WhatWeDo />
      <HowWeWork />
      <SectorsSection />
      <HomeRfqSection />
    </>
  );
}
