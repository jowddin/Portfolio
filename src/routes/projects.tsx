import { createFileRoute } from "@tanstack/react-router";
import { Github, Rocket, Terminal } from "lucide-react";

import { Card, IconBox, Tag, Heading } from "@/components/site/blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead(
      "Projects — Mohammed Foysal",
      "Projects built by Mohammed Foysal, Computer Science student.",
    ),
  component: Projects,
});

function Projects() {
  const projects = [
    {
      title: "Rohingya CS Roster",
      desc: "A public roster where Rohingya computer science students can register, share their academic journeys and be visible as a community.",
      tech: ["HTML"],
      skills: ["Web page building", "Community project"],
      link: "https://github.com/jowddin/rohingya-cs-roster",
    },
    {
      title: "Python Student Eligibility Checker",
      desc: "A beginner Python project that uses user input, variables, conditional statements, and logical operators to determine student eligibility.",
      tech: ["Python"],
      skills: ["User input", "Conditionals", "Logical operators"],
      link: "",
    },
    {
      title: "Python Decision Assistant",
      desc: "A simple decision-making program using age, conditions, membership information, and different outcomes.",
      tech: ["Python"],
      skills: ["Branching logic", "Variables", "Program flow"],
      link: "",
    },
    {
      title: "Python Practice Projects",
      desc: "A collection of small Python exercises demonstrating programming fundamentals, loops, functions, data structures, and problem-solving.",
      tech: ["Python"],
      skills: ["Loops", "Functions", "Data structures"],
      link: "",
    },
  ];
  return (
    <section className="relative bg-muted py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading
          eyebrow="Projects"
          title="Things I've built"
          sub="Small projects that show my progress — more are on the way."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <Card key={p.title} className="flex flex-col">
              <IconBox>
                <Terminal />
              </IconBox>
              <h2 className="text-lg font-semibold">{p.title}</h2>
              <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground sm:text-sm">
                {p.desc}
              </p>
              <p className="mt-4 hidden text-xs font-bold uppercase tracking-wider text-muted-foreground sm:block">
                Technologies
              </p>
              <div className="mt-3 flex flex-wrap gap-2 sm:mt-2">
                {p.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <p className="mt-4 hidden text-xs font-bold uppercase tracking-wider text-muted-foreground sm:block">
                Skills shown
              </p>
              <div className="mt-3 flex flex-wrap gap-2 sm:mt-2">
                {p.skills.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  <Github size={16} /> View on GitHub
                </a>
              ) : (
                <span className="mt-5 inline-flex items-center gap-2 text-base text-muted-foreground sm:text-sm">
                  <Github size={16} /> GitHub link coming soon
                </span>
              )}
            </Card>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border-2 border-dashed border-primary/40 bg-card p-8 text-center">
          <Rocket className="mx-auto text-primary" />
          <h2 className="mt-3 text-lg font-semibold">Future Projects</h2>
          <p className="mx-auto mt-2 max-w-xl text-base text-muted-foreground sm:text-sm">
            Coming soon: projects in software development, cybersecurity, web development, and other
            Computer Science topics.
          </p>
        </div>
      </div>
    </section>
  );
}
