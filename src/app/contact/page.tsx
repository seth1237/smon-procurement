import type { Metadata } from "next";
import { HomeRfqSection } from "@/components/sections/HomeSections";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return <HomeRfqSection />;
}
