import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { PortfolioNav } from "@/components/portfolio-nav";
import { ProfileHeader } from "@/components/portfolio-frame";
import { PortfolioLogoCloud } from "@/components/portfolio-logo-cloud";
import { SmoothScrollController } from "@/components/smooth-scroll-controller";
import { SmoothCursor } from "@/components/smooth-cursor";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
  title: "David Johnson — Selected work",
  description: "A selection of web experiences, interfaces, and tools by David Johnson.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="font-sans">
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <div className="portfolio-shell">
              <ProfileHeader />
              <PortfolioLogoCloud />
              <PortfolioNav />
              <PageTransition>{children}</PageTransition>
            </div>
          </div>
        </div>
        <SmoothScrollController />
        <SmoothCursor />
      </body>
    </html>
  );
}
