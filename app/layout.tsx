import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import { PortfolioNav } from "@/components/portfolio-nav";
import { ProfileHeader } from "@/components/portfolio-frame";
import { PortfolioLogoCloud } from "@/components/portfolio-logo-cloud";
import { SmoothScrollController } from "@/components/smooth-scroll-controller";
import { SmoothCursor } from "@/components/smooth-cursor";
import { PageTransition } from "@/components/page-transition";
import { WelcomeIntro } from "@/components/welcome-intro";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} — Selected work`,
  description: `${profile.about} Selected full-stack projects, experience, and skills.`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="font-sans" suppressHydrationWarning>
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
        <WelcomeIntro />
        <Script id="welcome-intro-init" strategy="beforeInteractive">
          {`(function () {
  var root = document.documentElement;
  var themeKey = "maya-portfolio-theme";
  var key = "maya-portfolio-welcome-intro-seen";

  try {
    var savedTheme = window.localStorage.getItem(themeKey);
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", savedTheme === "dark" || (savedTheme !== "light" && prefersDark));
  } catch (error) {
    console.error("Could not read the color theme preference.", error);
    root.classList.toggle("dark", window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function finishFallback() {
    if (root.dataset.welcomeIntro !== "active") return;
    var intro = document.querySelector(".welcome-intro");
    if (intro && intro.dataset.animationReady === "true") return;

    function completeFallback() {
      if (intro && intro.dataset.animationReady === "true") return;
      root.removeAttribute("data-welcome-intro");
      delete root.dataset.welcomeIntroFallback;
      var page = document.getElementById("smooth-wrapper");
      if (page) page.inert = false;
      try {
        window.localStorage.setItem(key, "1");
      } catch (error) {
        console.error("Could not save the welcome intro preference.", error);
      }
    }

    if (intro) {
      intro.addEventListener("animationend", completeFallback, { once: true });
    } else {
      completeFallback();
      return;
    }

    root.dataset.welcomeIntroFallback = "active";
  }

  try {
    if (window.localStorage.getItem(key) === "1") return;
  } catch (error) {
    console.error("Could not read the welcome intro preference.", error);
  }

  root.dataset.welcomeIntro = "active";
  window.setTimeout(finishFallback, 2350);
})();`}
        </Script>
      </body>
    </html>
  );
}
