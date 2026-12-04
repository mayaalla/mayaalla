import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { PortfolioDialog } from "@/components/portfolio-dialog";
import { StackItem } from "@/components/stack-icon";
import { projects } from "@/lib/portfolio";
import { PortfolioFooter } from "@/components/portfolio-frame";
import { ProjectCardMotion } from "@/components/project-card-motion";

export default function Home() {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <section id="work" aria-label="Selected work" className="work-grid" tabIndex={-1}>
          {projects.map((project, index) => (
            <ProjectCardMotion key={project.name} titleId={`project-${index}`}>
              <Card>
                <div className="project-thumbnail">
                  <Image src={project.image} alt={`${project.name} preview`} fill sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 839px) calc((100vw - 64px) / 2), 388px" preload={index < 2} className={project.imageFit === "contain" ? "project-image project-image-contain" : "project-image"} />
                </div>
                <CardHeader><CardTitle><h2 id={`project-${index}`}>{project.name}</h2></CardTitle></CardHeader>
                <CardContent>
                  <ul className="project-stack" aria-label={`${project.name} technology stack`}>
                    {project.stack.map((tech) => <li key={tech}><StackItem technology={tech} /></li>)}
                  </ul>
                </CardContent>
                <CardFooter>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit the live app — ${project.name} (opens in a new tab)`} className={buttonVariants({ variant: "portfolio-primary", className: "project-visit-link" })}>Visit live app<ArrowUpRight className="project-visit-arrow" data-icon="inline-end" aria-hidden="true" /></a>
                  <PortfolioDialog title={project.name} description="Project overview" trigger={<Button variant="portfolio-outline" aria-label={`View case study — ${project.name}`}>View case study<ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>}>
                    <div className="case-study">
                      <div className="case-image"><Image src={project.image} alt={`${project.name} interface`} fill sizes="(max-width: 639px) 90vw, 500px" className={project.imageFit === "contain" ? "project-image project-image-contain" : "project-image"} /></div>
                      <p>{project.overview}</p>
                      <section><h3>The challenge</h3><p>{project.challenge}</p></section>
                      <section><h3>The approach</h3><p>{project.approach}</p></section>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "portfolio-outline" })}>Visit live app<ArrowUpRight data-icon="inline-end" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                      <a href={project.caseStudyUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "portfolio-outline" })}>View case study on GitHub<ArrowUpRight data-icon="inline-end" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                    </div>
                  </PortfolioDialog>
                </CardFooter>
              </Card>
            </ProjectCardMotion>
          ))}
        </section>
      </main>
      <PortfolioFooter />
    </>
  );
}
