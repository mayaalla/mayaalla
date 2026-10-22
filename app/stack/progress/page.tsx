import type { Metadata } from "next";
import Image from "next/image";
import { ProfileHeader, PortfolioNav, PortfolioFooter } from "@/components/portfolio-frame";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { profile } from "@/lib/portfolio";
import { stackCategories } from "@/lib/stack-progress";

export const metadata: Metadata = {
  title: `${profile.name} — Stack`,
  description: "My toolkit for front end, back end, and development operations, with a look at my familiarity with each technology.",
};

export default function StackPage() {
  return (
    <>
      <a href="#stack" className="skip-link">Skip to stack</a>
      <main className="portfolio-shell">
        <ProfileHeader />
        <PortfolioNav active="stack" />

        <section id="stack" aria-labelledby="stack-heading" className="stack-section" tabIndex={-1}>
          <div className="stack-introduction">
            <h2 id="stack-heading" className="text-hero">My stack.</h2>
            <p>The tools I build with, and what I&apos;m learning along the way.</p>
          </div>

          {/* Only the UI primitives hydrate; the content and logos stay server-rendered. */}
          <Tabs defaultValue="frontend" className="stack-tabs">
            <TabsList variant="portfolio" aria-label="Stack categories">
              {stackCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} variant="portfolio">{category.label}</TabsTrigger>
              ))}
            </TabsList>

            {stackCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="stack-panel">
                {category.description ? <p className="stack-category-description">{category.description}</p> : null}
                <ul className="skills-grid" aria-label={`${category.label} technologies`}>
                  {category.skills.map((skill) => (
                    <li key={skill.id}>
                      <Card>
                        <CardHeader className="skill-header">
                          <div className="skill-logo-tile" aria-hidden="true">
                            <Image src={`/stack/${skill.icon.split("/").pop()}`} alt="" width={24} height={24} className="skill-logo" />
                          </div>
                          <div className="skill-introduction">
                            <CardTitle><h3 id={`skill-${skill.id}`}>{skill.name}</h3></CardTitle>
                            <CardDescription>{skill.description}</CardDescription>
                          </div>
                        </CardHeader>
                        <CardContent className="skill-meter">
                          <Progress value={skill.proficiency} aria-labelledby={`skill-${skill.id}`}>
                            <ProgressLabel>Familiarity<span className="sr-only"> with {skill.name}</span></ProgressLabel>
                            <ProgressValue />
                          </Progress>
                        </CardContent>
                      </Card>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
          <p className="stack-rating-note">Example ratings, ready to be replaced with my own self-assessment.</p>
        </section>

        <PortfolioFooter />
      </main>
    </>
  );
}
