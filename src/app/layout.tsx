import type { Metadata } from "next";
import { Poppins, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/content/site";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brand.fullName} — ${siteConfig.brand.tagline}`,
    template: `%s — ${siteConfig.brand.fullName}`,
  },
  description:
    "Media Wave Technologies is an IT consulting and software studio in Chennai and Trichy delivering Web Design, Web Development, Software Solutions, Mobile App Development, E-Commerce, and Digital Marketing.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${spaceGrotesk.variable}`}>
      <body
        className={`${poppins.className} bg-mw-white text-mw-ink font-body antialiased selection:bg-mw-cyan/25 selection:text-mw-navy`}
      >
        <SiteShell header={<SiteHeader />} footer={<SiteFooter />}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
