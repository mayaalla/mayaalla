import { Download } from "lucide-react";
import { FiGithub, FiLinkedin, FiPhone } from "react-icons/fi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MetallicButton } from "@/components/ui/metallic-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/portfolio";

const socialIcons = { github: FiGithub, linkedin: FiLinkedin };
const resumeButtonSettings = {
  viewMode: "text" as const,
  baseColor: "#000000",
  sheenColor: "#ffffff",
  bandCount: 4,
  edgeBlur: 0.5,
  flowAngle: 45,
  zoom: 8,
  warp: 0,
  redFringe: 0.3,
  blueFringe: 0.3,
  idleSpeed: 0.6,
  hoverSpeed: 1,
  clickSpeed: 2.4,
};

export function ProfileHeader({ headingLevel = 1 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <header className="profile-header">
      <div className="profile-identity">
        <ThemeToggle />
        <Avatar className="profile-avatar size-[72px]">
          <AvatarImage src={profile.avatar} alt={profile.name} />
          <AvatarFallback>MA</AvatarFallback>
        </Avatar>
      </div>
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
          <a href={`tel:${profile.phoneHref}`} aria-label="Call me" title="Call me" className="social-link"><FiPhone aria-hidden="true" /></a>
        </div>
        <MetallicButton
          {...resumeButtonSettings}
          label="Download my resume"
          icon={<Download aria-hidden="true" />}
          href={profile.resumeUrl || undefined}
          target={profile.resumeUrl ? "_blank" : undefined}
          rel={profile.resumeUrl ? "noopener noreferrer" : undefined}
          disabled={!profile.resumeUrl}
          title={profile.resumeUrl ? undefined : "Resume link will be added soon"}
        />
      </div>
    </header>
  );
}

export function PortfolioFooter() {
  return <footer className="portfolio-footer"><span>© 2026 {profile.name}</span><span>Made with care.</span></footer>;
}
