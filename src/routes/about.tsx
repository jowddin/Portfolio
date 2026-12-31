import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Card, Tag, MainButton } from "@/components/site/blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About — Mohammed Foysal",
      "About Mohammed Foysal, a Computer Science student at the University of the People.",
    ),
  component: About,
});

function About() {
  const items = [
    "Continuous learning",
    "Python programming",
    "Java programming",
    "Computer science",
    "Cybersecurity",
    "Software engineering",
    "Technology",
    "Problem-solving",
    "Professional development",
  ];
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-14 md:py-24">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">About me</p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Learning with purpose, one step at a time
          </h1>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            I am currently studying Computer Science at the University of the People, where I am
            developing a strong foundation in programming and core computer science concepts. My
            journey started with curiosity about how computers and technology work, and it has grown
            into a commitment to building real technical skills.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            I'm especially interested in Python, Java, cybersecurity, and software development. I
            approach each new topic with patience and practice, and I value honest progress over
            shortcuts.
          </p>
          <div className="mt-6">
            <MainButton to="/contact">
              Let's Connect <ArrowRight size={16} />
            </MainButton>
          </div>
        </div>
        <Card>
          <h2 className="mb-4 font-semibold">What I'm committed to</h2>
          <div className="flex flex-wrap gap-2">
            {items.map((i) => (
              <Tag key={i}>{i}</Tag>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
