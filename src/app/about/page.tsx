import type { Metadata } from "next";
import { ValueSection } from "@/components/sections/HomeSections";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return <ValueSection />;
}
