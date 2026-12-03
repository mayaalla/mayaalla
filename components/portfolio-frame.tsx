import { Download } from "lucide-react";
import { FiGithub, FiLinkedin, FiPhone } from "react-icons/fi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShinyButton } from "@/components/ui/shiny-button";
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
          <ShinyButton href={profile.resumeUrl} download><Download data-icon="inline-start" aria-hidden="true" />Download my resume</ShinyButton>
        ) : (
          <ShinyButton aria-disabled="true" title="Resume link will be added soon"><Download data-icon="inline-start" aria-hidden="true" />Download my resume</ShinyButton>
        )}
      </div>
    </header>
  );
}

export function PortfolioFooter() {
  return <footer className="portfolio-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>Made with care.</span></footer>;
}
