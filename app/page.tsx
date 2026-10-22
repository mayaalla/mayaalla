import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { PortfolioDialog } from "@/components/portfolio-dialog";
import { StackItem } from "@/components/stack-icon";
import { projects } from "@/lib/portfolio";
import { ProfileHeader, PortfolioNav, PortfolioFooter } from "@/components/portfolio-frame";

export default function Home() {
  return (
    <>
      <a href="#work" className="skip-link">Skip to work</a>
      <main className="portfolio-shell">
        <ProfileHeader />
        <PortfolioNav active="work" />

        <section id="work" aria-label="Selected work" className="work-grid" tabIndex={-1}>
          {projects.map((project, index) => (
            <article key={project.name} aria-labelledby={`project-${index}`}>
              <Card>
                <div className="project-thumbnail">
                  <Image src={project.image} alt={`${project.name} website preview`} fill sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 839px) calc((100vw - 64px) / 2), 388px" preload={index < 2} className="project-image" />
                </div>
                <CardHeader><CardTitle><h2 id={`project-${index}`}>{project.name}</h2></CardTitle></CardHeader>
                <CardContent>
                  <ul className="project-stack" aria-label={`${project.name} technology stack`}>
                    {project.stack.map((tech) => <li key={tech}><StackItem technology={tech} /></li>)}
                  </ul>
                </CardContent>
                <CardFooter>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the website — ${project.name} (opens in a new tab)`} className={buttonVariants({ variant: "portfolio-outline" })}>Visit the website<ArrowUpRight data-icon="inline-end" aria-hidden="true" /></a>
                  <PortfolioDialog title={project.name} description="An illustrative case study." trigger={<Button variant="portfolio-primary" aria-label={`View case study — ${project.name}`}>View case study<ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>}>
                    <div className="case-study">
                      <div className="case-image"><Image src={project.image} alt={`${project.name} interface`} fill sizes="(max-width: 639px) 90vw, 500px" className="project-image" /></div>
                      <p>{project.overview}</p>
                      <section><h3>The challenge</h3><p>{project.challenge}</p></section>
                      <section><h3>The approach</h3><p>{project.approach}</p></section>
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "portfolio-outline" })}>Visit the website<ArrowUpRight data-icon="inline-end" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                    </div>
                  </PortfolioDialog>
                </CardFooter>
              </Card>
            </article>
          ))}
        </section>
        <PortfolioFooter />
      </main>
    </>
  );
}
