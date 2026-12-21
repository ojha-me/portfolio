import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-eight-orpin-11.vercel.app"),
  title: "LeadTanuki — AI co-founder for solo SaaS founders",
  description:
    "LeadTanuki is an AI co-founder for solo SaaS founders. It finds buyer-intent leads from public conversations, scores them with verbatim evidence, figures out the best growth channels, and plans the day.",
  keywords: [
    "LeadTanuki",
    "AI co-founder",
    "solo SaaS founders",
    "buyer-intent leads",
    "lead discovery",
    "growth channels",
    "daily plan",
    "Business Brain",
  ],
  alternates: {
    canonical: "/projects/leadtanuki",
  },
  openGraph: {
    title: "LeadTanuki — AI co-founder for solo SaaS founders",
    description:
      "Finds buyer-intent leads from public conversations, scores them with verbatim evidence, figures out the best growth channels, and plans the day.",
    url: "/projects/leadtanuki",
    siteName: "Dinesh Ojha Portfolio",
    type: "website",
    images: [
      {
        url: "/leadtanuki-discover.jpg",
        width: 1600,
        height: 984,
        alt: "LeadTanuki lead discovery screen with scored, proof-backed leads from public conversations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LeadTanuki — AI co-founder for solo SaaS founders",
    description:
      "Finds buyer-intent leads from public conversations, scores them with verbatim evidence, figures out the best growth channels, and plans the day.",
    images: ["/leadtanuki-discover.jpg"],
  },
};

export default function LeadTanukiLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
