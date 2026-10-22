import Link from "next/link";
import { Download } from "lucide-react";
import { FiGithub, FiLinkedin, FiPhone } from "react-icons/fi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { profile } from "@/lib/portfolio";

const socialIcons = { github: FiGithub, linkedin: FiLinkedin };

export function ProfileHeader({ headingLevel = 1 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <header className="profile-header">
      <Avatar className="profile-avatar size-[48px]">
        <AvatarImage src={profile.avatar} alt={profile.name} />
        <AvatarFallback>DJ</AvatarFallback>
      </Avatar>
      <div className="profile-introduction">
        <Heading className="text-hero">Hey, I&apos;m {profile.name}.</Heading>
        <p className="profile-copy">{profile.introduction}<br className="hidden sm:block" /> {profile.note}</p>
      </div>
      <div className="profile-actions">
        <div className="social-links" aria-label="Social and phone links">
          {profile.socials.map((social) => {
            const Icon = socialIcons[social.icon];
            return <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.name} (opens in a new tab)`} title={social.name} className="social-link"><Icon aria-hidden="true" /></a>;
          })}
          <a href={`tel:${profile.phone}`} aria-label="Call me" title="Call me" className="social-link"><FiPhone aria-hidden="true" /></a>
        </div>
        {profile.resumeUrl ? (
          <a href={profile.resumeUrl} download className={buttonVariants({ variant: "resume", className: "portfolio-resume-shiny" })}><span className="portfolio-resume-shiny-content"><Download data-icon="inline-start" aria-hidden="true" />Download my resume</span></a>
        ) : (
          <Button variant="resume" className="portfolio-resume-shiny" aria-disabled="true" title="Resume link will be added soon"><span className="portfolio-resume-shiny-content"><Download data-icon="inline-start" aria-hidden="true" />Download my resume</span></Button>
        )}
      </div>
    </header>
  );
}

export function PortfolioNav({ active }: { active: "work" | "stack" | "about" | "contact" }) {
  return (
    <nav className="portfolio-nav" aria-label="Main navigation">
      <Link href={active === "work" ? "#work" : "/#work"} aria-current={active === "work" ? "page" : undefined} className={buttonVariants({ variant: active === "work" ? "nav-active" : "nav" })}>Work</Link>
      <Link href="/stack" aria-current={active === "stack" ? "page" : undefined} className={buttonVariants({ variant: active === "stack" ? "nav-active" : "nav" })}>Stack</Link>
      <Link href="/about" aria-current={active === "about" ? "page" : undefined} className={buttonVariants({ variant: active === "about" ? "nav-active" : "nav" })}>About</Link>
      <Link href="/contact" aria-current={active === "contact" ? "page" : undefined} className={buttonVariants({ variant: active === "contact" ? "nav-active" : "nav" })}>Contact</Link>
    </nav>
  );
}

export function PortfolioFooter() {
  return <footer className="portfolio-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>Made with care.</span></footer>;
}
