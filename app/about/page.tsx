import type { Metadata } from "next";
import Image from "next/image";
import { ProfileHeader, PortfolioNav, PortfolioFooter } from "@/components/portfolio-frame";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { about, experience, education, achievements, type BackgroundEntry } from "@/lib/about";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} — About`,
  description: "A little about me, my experience, education, and the things I’ve been part of.",
};

function BackgroundList({ entries }: { entries: BackgroundEntry[] }) {
  return (
    <ol className="about-background-list">
      {entries.map((entry) => (
        <li key={`${entry.organization}-${entry.title}`} className="about-background-entry">
          <p className="about-period">{entry.period}</p>
          <div className="about-entry-content">
            <h3>{entry.title}</h3>
            <p className="about-organization">{entry.organization} <span>{entry.location}</span></p>
            <p className="about-entry-description">{entry.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function AboutPage() {
  return (
    <>
      <a href="#about" className="skip-link">Skip to about</a>
      <main className="portfolio-shell">
        <ProfileHeader headingLevel={2} />
        <PortfolioNav active="about" />

        <div id="about" className="about-page" tabIndex={-1}>
          <section className="about-intro" aria-labelledby="about-title">
            <h1 id="about-title" className="text-hero">A little about me.</h1>
            <p className="about-lead">{about.introduction}</p>
            <div className="about-story">
              <p>{about.story}</p>
              <p>{about.approach}</p>
            </div>
            <p className="about-sample-note">A sample story for now. Real details coming soon.</p>
          </section>

          <section className="about-section" aria-labelledby="experience-title">
            <h2 id="experience-title" className="text-hero">Experience.</h2>
            <BackgroundList entries={experience} />
          </section>

          <section className="about-section" aria-labelledby="education-title">
            <h2 id="education-title" className="text-hero">Education.</h2>
            <BackgroundList entries={education} />
          </section>

          <section className="about-section" aria-labelledby="achievements-title">
            <div className="about-section-intro">
              <h2 id="achievements-title" className="text-hero">Along the way.</h2>
              <p>Hackathons, communities, and a few things I’m proud to have been part of.</p>
            </div>
            <div className="about-achievements">
              {achievements.map((achievement) => (
                <article key={achievement.id} aria-labelledby={`${achievement.id}-title`}>
                  <Card>
                    <div className="certificate-preview">
                      <Image src={achievement.image} alt={`Sample ${achievement.title} certificate, ${achievement.year}`} width={960} height={640} sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 839px) calc((100vw - 64px) / 2), 388px" />
                    </div>
                    <CardHeader>
                      <CardDescription>{achievement.distinction}</CardDescription>
                      <CardTitle><h3 id={`${achievement.id}-title`}>{achievement.title}</h3></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-2 pb-6">
                      <p className="about-certificate-meta">
                        {achievement.issuer !== achievement.title ? <span>{achievement.issuer}</span> : null}
                        <span>{achievement.year}</span>
                      </p>
                    </CardContent>
                  </Card>
                </article>
              ))}
            </div>
          </section>
        </div>

        <PortfolioFooter />
      </main>
    </>
  );
}
