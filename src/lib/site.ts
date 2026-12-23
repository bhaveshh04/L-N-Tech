// Edit this file first. Everything on the site (contact details, SEO, schema) reads from here.

export const site = {
  name: "L & N Tech",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com").replace(/\/$/, ""),
  tagline: "PLC programming, robotics integration and machine troubleshooting",
  description:
    "L & N Tech programs PLCs, integrates industrial robots and troubleshoots stopped machines. We also build dashboards, data logging and custom software for your plant.",
  // Replace these placeholders with real details.
  phone: "+91 00000 00000",
  email: "email@yourdomain.com",
  city: "Your City",
  region: "Your State",
  country: "IN",
  areaServed: "India",
  keywords: [
    "PLC programming",
    "PLC programmer",
    "industrial automation",
    "robotics integration",
    "HMI SCADA development",
    "machine troubleshooting",
    "breakdown support",
    "special purpose machine automation",
    "industrial software development",
  ],
};

/** True when a value has been replaced with real data (used to keep placeholders out of schema markup). */
export function isReal(value: string): boolean {
  return !/0{5}|yourdomain|your city|your state/i.test(value);
}

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/services/machine-troubleshooting", label: "Troubleshooting" },
  { href: "/software-development", label: "Software" },
  { href: "/contact", label: "Contact" },
];
