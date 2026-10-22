import Link from "next/link";
import { Download, Mail } from "lucide-react";
import { FiGithub, FiLinkedin, FiPhone } from "react-icons/fi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { PortfolioDialog } from "@/components/portfolio-dialog";
import { profile } from "@/lib/portfolio";

const socialIcons = { github: FiGithub, linkedin: FiLinkedin };

export function ProfileHeader() {
  return (
    <header className="profile-header">
      <Avatar className="profile-avatar">
        <AvatarImage src={profile.avatar} alt={profile.name} />
        <AvatarFallback>DJ</AvatarFallback>
      </Avatar>
      <div className="profile-introduction">
        <h1 className="text-hero">Hey, I&apos;m {profile.name}.</h1>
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
          <a href={profile.resumeUrl} download className={buttonVariants({ variant: "resume" })}><Download data-icon="inline-start" aria-hidden="true" />Download my resume</a>
        ) : (
          <Button variant="resume" aria-disabled="true" title="Resume link will be added soon"><Download data-icon="inline-start" aria-hidden="true" />Download my resume</Button>
        )}
      </div>
    </header>
  );
}

export function PortfolioNav({ active }: { active: "work" | "stack" }) {
  return (
    <nav className="portfolio-nav" aria-label="Main navigation">
      <Link href={active === "work" ? "#work" : "/#work"} aria-current={active === "work" ? "page" : undefined} className={buttonVariants({ variant: active === "work" ? "nav-active" : "nav" })}>Work</Link>
      <Link href="/stack" aria-current={active === "stack" ? "page" : undefined} className={buttonVariants({ variant: active === "stack" ? "nav-active" : "nav" })}>Stack</Link>
      <PortfolioDialog title={`A little about ${profile.name.split(" ")[0]}`} description="Developer, designer, and a curious person." trigger={<Button variant="nav">About</Button>}>
        <p className="dialog-copy">{profile.about}</p>
      </PortfolioDialog>
      <PortfolioDialog title="Let's make something good." description="Have a project in mind, or just want to say hello?" trigger={<Button variant="nav">Contact</Button>}>
        <a href={`mailto:${profile.email}`} className={buttonVariants({ variant: "portfolio-primary" })}><Mail data-icon="inline-start" aria-hidden="true" />{profile.email}</a>
      </PortfolioDialog>
    </nav>
  );
}

export function PortfolioFooter() {
  return <footer className="portfolio-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>Made with care.</span></footer>;
}
