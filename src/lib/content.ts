export const site = {
  name: "Smon Procurement",
  tagline: "Your Procurement | Our Responsibility",
  description:
    "We source, negotiate and deliver what your organisation needs, so your team can stay on its real work.",
  domain: "smonprocurement.co.ke",
  phones: [
    { display: "+254759433906", tel: "+254759433906" },
    { display: "+254 793 961511", tel: "+254793961511" },
  ],
  phone: "+254759433906",
  phoneAlt: "+254 793 961511",
  email: "info@smonprocurement.co.ke",
  whatsapp: "https://wa.me/254759433906",
  address: "[OFFICE ADDRESS], Kenya",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "How we work", href: "/#process" },
  { label: "Sectors", href: "/#sectors" },
];

export const quickActions = [
  {
    title: "Request a quote",
    body: "Send us your list or specification",
    href: "/#contact",
    cta: "Start →",
  },
  {
    title: "Outsource buying",
    body: "Let us run your procurement desk",
    href: "/services#outsourced-procurement",
    cta: "Learn how →",
  },
  {
    title: "Become a supplier",
    body: "Register your interest in working with us",
    href: "/#contact",
    cta: "Apply →",
  },
];

export const valuePoints = [
  "A single point of contact for every order",
  "Side-by-side quotes before you commit",
  "A clear record your auditors can follow",
];

export const services = [
  {
    id: "strategic-sourcing",
    title: "Strategic sourcing",
    short:
      "Market search, quotations and negotiation to get the right value, not only the lowest price.",
    body: "For purchases where price, quality and lead time all matter.",
    youGet:
      "a supplier shortlist, side-by-side quote comparison and a written recommendation.",
    image: "/illustrations/card-sourcing.png",
    blockImage: "/illustrations/sourcing-block.png",
    featured: true,
  },
  {
    id: "supply-of-goods",
    title: "Supply of goods",
    short:
      "Office, IT, industrial and general supplies delivered against clear specifications.",
    body: "Office, IT, industrial and general supplies from one point of contact.",
    youGet: "one quotation, one delivery schedule and one invoice trail.",
    image: "/illustrations/card-supply.png",
    blockImage: "/illustrations/supply-block.png",
    featured: true,
  },
  {
    id: "logistics-and-delivery",
    title: "Logistics and delivery",
    short: "Coordination of transport, receipt and inspection at your premises.",
    body: "The order is only finished when the goods arrive as specified.",
    youGet: "transport coordination, delivery notes and inspection at receipt.",
    image: "/illustrations/card-logistics.png",
    featured: true,
  },
  {
    id: "outsourced-procurement",
    title: "Outsourced procurement",
    short: "We act as your procurement desk, from requisition to closed order.",
    body: "For teams without a procurement department, or with an overloaded one.",
    youGet: "requisition handling, ordering, follow-up and regular reporting.",
  },
  {
    id: "supplier-management",
    title: "Supplier management",
    short: "Vetting, performance follow-up and a supplier list you can rely on.",
    body: "Keep a dependable supplier base without chasing it yourself.",
    youGet: "vetting records, performance notes and renewal reminders.",
  },
  {
    id: "procurement-advisory",
    title: "Procurement advisory",
    short: "Policies, processes and training that make buying easier to audit.",
    body: "Build a process your staff can follow and your auditors can trace.",
    youGet: "a process review, templates and team training.",
  },
];

export const steps = [
  {
    n: "1",
    title: "Tell us the need",
    body: "Share your list, specifications, budget and date.",
  },
  {
    n: "2",
    title: "We source",
    body: "We approach suitable suppliers and compare their offers.",
  },
  {
    n: "3",
    title: "You approve",
    body: "You see the options and our recommendation, then decide.",
  },
  {
    n: "4",
    title: "We deliver",
    body: "We follow the order through to receipt and sign-off.",
  },
];

export const sectors = [
  { title: "Government and public bodies", icon: "landmark" },
  { title: "NGOs and development", icon: "globe" },
  { title: "Education and healthcare", icon: "graduation" },
  { title: "Construction and manufacturing", icon: "factory" },
  { title: "Corporates and SMEs", icon: "buildings" },
];
