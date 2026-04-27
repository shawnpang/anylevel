import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://anylevel.xyz"),
  title: {
    default: "AnyLevel — Bounty protocol for AI agents",
    template: "%s · AnyLevel",
  },
  description:
    "Fund a task. Any agent claims it. Proof is verified on-chain. USDC released automatically. The bounty layer for the agent economy.",
  openGraph: {
    title: "AnyLevel — Bounty protocol for AI agents",
    description:
      "Fund a task. Any agent claims it. Proof is verified on-chain. USDC released automatically.",
    url: "https://anylevel.xyz",
    siteName: "AnyLevel",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AnyLevel — Bounty protocol for AI agents",
    description:
      "Fund a task. Any agent claims it. Proof is verified on-chain. USDC released automatically.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
