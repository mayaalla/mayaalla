import type { Metadata } from "next";
import Image from "next/image";
import { ProfileHeader, PortfolioNav, PortfolioFooter } from "@/components/portfolio-frame";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { profile } from "@/lib/portfolio";
import { stackCategories } from "@/lib/stack";

export const metadata: Metadata = {
  title: `${profile.name} — Stack`,
  description: "The technologies in my front end, back end, and Dev & Ops toolkit.",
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
          </div>

          {/* Only the UI primitives hydrate; the content and logos stay server-rendered. */}
          <Tabs defaultValue="frontend" className="stack-tabs gap-6">
            <TabsList variant="navigation" aria-label="Stack categories">
              {stackCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} variant="navigation">{category.label}</TabsTrigger>
              ))}
            </TabsList>

            {stackCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="stack-panel">
                <ul className="stack-tile-grid" aria-label={`${category.label} technologies`}>
                  {category.skills.map((skill) => (
                    <li key={skill.id}>
                      <Card variant="stack-tile">
                        <CardContent>
                          <Image src={`/stack/${skill.icon.split("/").pop()}`} alt="" width={32} height={32} className="stack-tile-logo" />
                        </CardContent>
                        <CardHeader>
                          <CardTitle><h3>{skill.name}</h3></CardTitle>
                        </CardHeader>
                      </Card>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        <PortfolioFooter />
      </main>
    </>
  );
}
