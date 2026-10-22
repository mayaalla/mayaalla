"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [draftOpened, setDraftOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const sender = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const nextErrors: ContactErrors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!message) nextErrors.message = "Please write a message.";
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name.replace(/[\r\n]/g, " ")}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${sender}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  }

  return (
    <form
      className="contact-form"
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      aria-label="Send a message"
      onSubmit={handleSubmit}
      onInvalid={(event) => {
        const input = event.target as HTMLInputElement | HTMLTextAreaElement;
        setErrors((previous) => ({ ...previous, [input.name]: input.validationMessage }));
      }}
      onInput={(event) => {
        const input = event.target as HTMLInputElement | HTMLTextAreaElement;
        setErrors((previous) => ({ ...previous, [input.name]: undefined }));
        setDraftOpened(false);
      }}
    >
          <FieldGroup className="gap-6">
            <FieldGroup className="sm:flex-row">
            <Field data-invalid={Boolean(errors.name)}>
              <FieldLabel htmlFor="contact-name">Your name</FieldLabel>
              <Input id="contact-name" name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={100} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
              {errors.name ? <FieldError id="contact-name-error">{errors.name}</FieldError> : null}
            </Field>
            <Field data-invalid={Boolean(errors.email)}>
              <FieldLabel htmlFor="contact-email">Your email</FieldLabel>
              <Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
              {errors.email ? <FieldError id="contact-email-error">{errors.email}</FieldError> : null}
            </Field>
            </FieldGroup>
            <Field data-invalid={Boolean(errors.message)}>
              <FieldLabel htmlFor="contact-message">Message</FieldLabel>
              <Textarea id="contact-message" name="message" placeholder="What are you working on? How can I help?" rows={6} required maxLength={3000} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
              {errors.message ? <FieldError id="contact-message-error">{errors.message}</FieldError> : null}
            </Field>
          </FieldGroup>
        <div className="contact-compose-footer">
          <Button type="submit" variant="portfolio-primary" size="resume">Send message<Send data-icon="inline-end" aria-hidden="true" /></Button>
          <p role="status" className="contact-form-note basis-full">
            {draftOpened ? <>Finish sending in your email app. If no draft opened, email <a href={`mailto:${email}`}>{email}</a> directly. Your message is still here.</> : null}
          </p>
        </div>
    </form>
  );
}
