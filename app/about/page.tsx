import type { Metadata } from "next";
import Image from "next/image";
import { PortfolioFooter } from "@/components/portfolio-frame";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { about, experience, education, achievements, type BackgroundEntry } from "@/lib/about";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} — About`,
  description: `${profile.about} Explore my experience, education, languages, and hackathon projects.`,
};

function BackgroundList({ entries }: { entries: BackgroundEntry[] }) {
  return (
    <ol className="about-background-list">
      {entries.map((entry) => (
        <li key={`${entry.organization}-${entry.title}`} className="about-background-entry">
          <p className="about-period">{entry.period}</p>
          <div className="about-entry-content">
            <h3>{entry.title}</h3>
            <p className="about-organization">
              {entry.organization}
              {entry.location ? <span>{entry.location}</span> : null}
            </p>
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
      <main id="main-content" className="about-page" tabIndex={-1}>
        <section className="about-intro" aria-labelledby="about-title">
          <h2 id="about-title" className="text-hero">A little about me.</h2>
          <p className="about-lead">{about.introduction}</p>
          <div className="about-story">
            <p>{about.story}</p>
            <p>{about.approach}</p>
          </div>
          <p className="about-sample-note">Arabic: native. French: good professional proficiency. English: intermediate.</p>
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
            <h2 id="achievements-title" className="text-hero">Hackathons &amp; competitions.</h2>
            <p>Hackathons, communities, and projects I&apos;ve been part of.</p>
          </div>
          <div className="about-achievements">
            {achievements.map((achievement) => (
              <article key={achievement.id} aria-labelledby={`${achievement.id}-title`}>
                <Card>
                  <div className="certificate-preview">
                    <Image src={achievement.image} alt={`${achievement.title} certificate`} width={960} height={640} sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 839px) calc((100vw - 64px) / 2), 388px" />
                  </div>
                  <CardHeader>
                    <CardDescription>{achievement.distinction}</CardDescription>
                    <CardTitle><h3 id={`${achievement.id}-title`}>{achievement.title}</h3></CardTitle>
                  </CardHeader>
                  <CardContent className="pt-2 pb-6">
                    <p className="about-certificate-meta">
                      <span>{achievement.issuer}</span>
                      <span>{achievement.date}</span>
                    </p>
                    <p className="about-entry-description">{achievement.description}</p>
                    <a
                      className="about-certificate-link"
                      href={achievement.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View certificate
                      <span className="sr-only"> for {achievement.title} (opens in a new tab)</span>
                    </a>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </>
  );
}
