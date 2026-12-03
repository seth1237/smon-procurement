import type { Metadata } from "next";
import { HomeRfqSection } from "@/components/sections/HomeSections";

export const metadata: Metadata = {
  title: "Request a quote",
};

export default function RfqPage() {
  return <HomeRfqSection />;
}
