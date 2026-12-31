import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Clock,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";

import { Card, Heading, XLogo } from "@/components/site/blocks";
import { CONTACT, pageHead } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact — Mohammed Foysal",
      "Contact Mohammed Foysal about an opportunity, a question or a collaboration.",
    ),
  component: Contact,
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "incomplete" | "sending" | "success" | "error">(
    "idle",
  );
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    // "required" accepts blank spaces, so check for real text before sending
    if (!name || !email || !message) {
      setStatus("incomplete");
      return;
    }
    setStatus("sending");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        "service_rytw0xj",
        "template_0sc8st9",
        {
          name,
          from_name: name,
          user_name: name,
          email,
          from_email: email,
          reply_to: email,
          message,
          to_email: CONTACT.email,
        },
        { publicKey: "bqaARRdrKtLQzwaJf" },
      );
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };
  const input =
    "w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none focus:ring-2 focus:ring-ring";
  return (
    <section className="bg-muted py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading
          eyebrow="Contact"
          title="Let's connect"
          sub="Have a question, an opportunity, or just want to say hello? I'd love to hear from you."
        />
        <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
          <Card>
            <ul className="space-y-5 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="shrink-0 text-primary" size={18} />
                <a
                  className="min-w-0 break-all font-medium transition-colors hover:text-primary"
                  href={`mailto:${CONTACT.email}`}
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Github className="shrink-0 text-primary" size={18} />
                <a
                  className="min-w-0 break-all font-medium transition-colors hover:text-primary"
                  href={CONTACT.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/jowddin
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Linkedin className="shrink-0 text-primary" size={18} />
                <a
                  className="min-w-0 break-all font-medium transition-colors hover:text-primary"
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/jowddin
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Facebook className="shrink-0 text-primary" size={18} />
                <a
                  className="min-w-0 break-all font-medium transition-colors hover:text-primary"
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noreferrer"
                >
                  facebook.com/jowddin
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="shrink-0 text-primary" size={18} />
                <a
                  className="min-w-0 break-all font-medium transition-colors hover:text-primary"
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  instagram.com/jowddin
                </a>
              </li>
              <li className="flex items-center gap-3">
                <XLogo className="shrink-0 text-primary" size={18} />
                <a
                  className="min-w-0 break-all font-medium transition-colors hover:text-primary"
                  href={CONTACT.x}
                  target="_blank"
                  rel="noreferrer"
                >
                  x.com/jowddin
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="shrink-0 text-primary" size={18} /> {CONTACT.location}
              </li>
            </ul>
            <div className="mt-6 border-t border-border pt-5">
              <p className="flex items-center gap-2 text-sm font-bold">
                <ShieldCheck className="shrink-0 text-primary" size={16} /> Your privacy
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>
                  Your name, email and message are sent through EmailJS straight to my inbox so I
                  can reply to you.
                </li>
                <li>
                  They are used only to answer your message — never sold, used for marketing, or
                  shared with anyone besides EmailJS, which delivers them.
                </li>
                <li>
                  They are kept in my email and in EmailJS's delivery records, not in a database on
                  this site. Ask me at{" "}
                  <a
                    className="break-all font-medium text-primary underline-offset-2 hover:underline"
                    href={`mailto:${CONTACT.email}`}
                  >
                    {CONTACT.email}
                  </a>{" "}
                  and I'll delete them.
                </li>
              </ul>
            </div>
          </Card>
          <Card>
            <form onSubmit={submit} className="space-y-4">
              <input
                required
                name="name"
                aria-label="Name"
                autoComplete="name"
                placeholder="Name"
                className={input}
              />
              <input
                required
                type="email"
                name="email"
                aria-label="Email"
                autoComplete="email"
                placeholder="Email"
                className={input}
              />
              <textarea
                required
                name="message"
                aria-label="Message"
                rows={5}
                placeholder="Message"
                className={input}
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-accent-foreground shadow-lg transition-transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
              >
                {status === "sending" ? "Sending..." : "Send Message"} <Send size={16} />
              </button>
              <p className="flex items-center gap-2 text-base text-muted-foreground sm:text-sm">
                <Clock className="shrink-0" size={14} /> I usually reply within a few days.
              </p>
              {status === "incomplete" && (
                <p role="alert" className="text-sm font-medium text-destructive">
                  Please fill in your name, email and message.
                </p>
              )}
              {status === "success" && (
                <p role="status" className="text-sm font-medium text-primary">
                  Thank you! Your message has been sent successfully.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-sm font-medium text-destructive">
                  Sorry, the message couldn't be sent. Please try again or email me at{" "}
                  <a className="underline" href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
