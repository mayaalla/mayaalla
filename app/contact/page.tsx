import type { Metadata } from "next";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { PortfolioFooter } from "@/components/portfolio-frame";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} — Contact`,
  description: `Get in touch with ${profile.name} about a project, an opportunity, or a question.`,
};

const socialIcons = { github: FiGithub, linkedin: FiLinkedin };

export default function ContactPage() {
  return (
    <>
      <main id="main-content" className="contact-page" aria-labelledby="contact-title" tabIndex={-1}>
        <div className="contact-introduction">
          <h2 id="contact-title" className="text-hero">Get in touch.</h2>
          <p>For a project, an opportunity, or just a hello.</p>
          <a href={`mailto:${profile.email}`} className="contact-email-link"><Mail aria-hidden="true" />{profile.email}<ArrowUpRight aria-hidden="true" /></a>
          <a href={`tel:${profile.phoneHref}`} className="contact-phone-link"><Phone aria-hidden="true" />{profile.phone}</a>
        </div>

        <ContactForm email={profile.email} />

        <section className="contact-details" aria-labelledby="contact-details-title">
          <h2 id="contact-details-title" className="sr-only">More ways to connect</h2>
          <dl className="contact-list">
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <div key={social.name} className="contact-item">
                  <dt><Icon aria-hidden="true" />{social.name}</dt>
                  <dd>
                    <a href={social.url} target="_blank" rel="noopener noreferrer">
                      {new URL(social.url).hostname.replace(/^www\./, "")}{new URL(social.url).pathname.replace(/\/$/, "")}
                      <ArrowUpRight aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      </main>
      <PortfolioFooter />
    </>
  );
}
