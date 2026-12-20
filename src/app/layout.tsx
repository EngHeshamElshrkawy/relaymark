import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Relaymark | Changelogs your users actually read",
  description:
    "Relaymark turns your merged pull requests into clear, on-brand release notes and ships them to email, Slack and your in-app widget.",
  openGraph: {
    title: "Relaymark | Changelogs your users actually read",
    description: "Turn merged pull requests into release notes your users read.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
