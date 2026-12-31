import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Users } from "lucide-react";

import { Card, IconBox, Tag, Heading } from "@/components/site/blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/experience")({
  head: () =>
    pageHead(
      "Experience — Mohammed Foysal",
      "The community and field work of Mohammed Foysal with ANANDO, CNRS and SHED.",
    ),
  component: Experience,
});

function Experience() {
  // Newest first. Edit, add or remove a role here.
  const roles = [
    {
      org: "ANANDO",
      position: "Hygiene education",
      dates: "2024 – 2025",
      resp: "Taught people about washing, personal hygiene and keeping their living environment clean.",
    },
    {
      org: "CNRS",
      position: "Field Volunteer",
      dates: "2023 – 2024",
      resp: "Collected data, made field visits and gathered information.",
    },
    {
      org: "SHED",
      position: "Community Volunteer",
      dates: "2022 – 2023",
      resp: "Did field work and WASH (water, sanitation and hygiene) activities in the camp.",
    },
  ];
  const skills = [
    "Communication",
    "Teamwork",
    "Data handling",
    "Problem solving",
    "Interpreting",
    "Time management",
    "Professional responsibility",
    "Working with diverse communities",
  ];
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-14 md:py-24">
      <Heading
        eyebrow="Experience"
        title="Professional experience"
        sub="Experience in organizational and community environments that shaped how I work."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {roles.map((r) => (
          <Card key={`${r.org} ${r.dates}`}>
            <div className="flex items-start justify-between">
              <IconBox>
                <Briefcase />
              </IconBox>
              <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
                {r.dates}
              </span>
            </div>
            <h2 className="text-lg font-semibold">{r.org}</h2>
            <p className="mt-1 text-sm font-medium text-primary">{r.position}</p>
            <p className="mt-3 text-base text-muted-foreground sm:text-sm">{r.resp}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <Users size={18} className="text-primary" /> Transferable skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </Card>
    </section>
  );
}
