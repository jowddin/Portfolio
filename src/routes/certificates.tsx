import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Award } from "lucide-react";

import { Heading } from "@/components/site/blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/certificates")({
  head: () =>
    pageHead(
      "Certificates — Mohammed Foysal",
      "Courses, programs and awards completed by Mohammed Foysal.",
    ),
  component: Certificates,
});

// The first three in each group show at once, so keep the most important ones there.
// To add one, put its image in public/certificates and copy a block here.
const CERTIFICATES = [
  {
    group: "Computer science and technology",
    items: [
      {
        title: "Python Data Structures",
        org: "University of Michigan, on Coursera",
        date: "Nov 2026",
        image: "/certificates/coursera-python-data-structures.jpg",
      },
      {
        title: "Introduction to Computer Security",
        org: "Royal Holloway, University of London, on Coursera",
        date: "Nov 2026",
        image: "/certificates/coursera-introduction-to-computer-security.jpg",
      },
      {
        title: "Introduction to Cyber Attacks",
        org: "New York University, on Coursera",
        date: "Nov 2026",
        image: "/certificates/coursera-introduction-to-cyber-attacks.jpg",
      },
      {
        title: "Technical Support Fundamentals",
        org: "Google, on Coursera",
        date: "Nov 2026",
        image: "/certificates/coursera-technical-support-fundamentals.jpg",
      },
      {
        title: "Introduction to Hardware and Operating Systems",
        org: "IBM, on Coursera",
        date: "Nov 2026",
        image: "/certificates/coursera-hardware-operating-systems.jpg",
      },
      {
        title: "NASA Open Science 101",
        org: "NASA",
        date: "Nov 2026",
        image: "/certificates/nasa-open-science-101.jpg",
      },
      {
        title: "Information Technology (IT) Fundamentals for Everyone",
        org: "IBM, on Coursera",
        date: "Nov 2026",
        image: "/certificates/coursera-it-fundamentals.jpg",
      },
      {
        title: "Code Yourself! An Introduction to Programming",
        org: "University of Edinburgh and Universidad ORT Uruguay, on Coursera",
        date: "Nov 2026",
        image: "/certificates/coursera-code-yourself.jpg",
      },
      {
        title: "Mathematics for Computer Science",
        org: "Goldsmiths, University of London, on Coursera",
        date: "Nov 2026",
        image: "/certificates/coursera-mathematics-for-computer-science.jpg",
      },
      {
        title: "Programming for Everybody (Getting Started with Python)",
        org: "University of Michigan, on Coursera",
        date: "Oct 2026",
        image: "/certificates/coursera-programming-for-everybody.jpg",
      },
      {
        title: "AI and Automation: How Emerging Technologies Are Shaping the Workplace",
        org: "University of the People",
        date: "Jul 2026",
        image: "/certificates/uopeople-ai-and-automation.jpg",
      },
    ],
  },
  {
    group: "English language",
    items: [
      {
        title: "EF SET English Certificate: C2 Proficient (77/100)",
        org: "EF SET, reading and listening",
        date: "Jul 2026",
        image: "/certificates/ef-set-english.jpg",
      },
      {
        title: "English B2 (Upper-Intermediate)",
        org: "Kiron Open Higher Education",
        date: "Apr 2026",
        image: "/certificates/kiron-english-b2.jpg",
      },
      {
        title: "English for Career Development",
        org: "University of Pennsylvania, on Coursera",
        date: "Jul 2025",
        image: "/certificates/coursera-english-for-career-development.jpg",
      },
      {
        title: "English B1 (Intermediate)",
        org: "Kiron Open Higher Education",
        date: "Apr 2026",
        image: "/certificates/kiron-english-b1.jpg",
      },
      {
        title: "Consonants of American English Pronunciation",
        org: "University of California, Irvine, on Coursera",
        date: "Jul 2025",
        image: "/certificates/coursera-american-english-consonants.jpg",
      },
      {
        title: "Fundamentals of English Grammar",
        org: "UniAthena with Cambridge International Qualifications, UK",
        date: "Jun 2025",
        image: "/certificates/uniathena-english-grammar.jpg",
      },
      {
        title: "ESL003: Upper-Intermediate English as a Second Language",
        org: "Saylor Academy",
        date: "Jun 2024",
        image: "/certificates/saylor-upper-intermediate-english.jpg",
      },
      {
        title: "English Language Certificate Course (3 months, online)",
        org: "EMM",
        date: "Jan 2021",
        image: "/certificates/emm-english-course.jpg",
      },
    ],
  },
  {
    group: "Leadership and life skills",
    items: [
      {
        title: "Virtual Student Leadership Conference 2026",
        org: "GHEA21 and Bard Center for Civic Engagement",
        date: "Oct 2026",
        image: "/certificates/ghea21-student-leadership-2026.jpg",
      },
      {
        title: "Certificate of Recognition: Ambassador Award",
        org: "University of the People",
        date: "AY2024-T1",
        image: "/certificates/uopeople-ambassador-award.jpg",
      },
      {
        title: "Emotional Intelligence in Teamwork: Strengthening Workplace Relationships",
        org: "University of the People",
        date: "Jul 2026",
        image: "/certificates/uopeople-emotional-intelligence.jpg",
      },
      {
        title: "Financial Literacy for Students: Budgeting, Saving, and Investing with Data",
        org: "University of the People",
        date: "Sep 2026",
        image: "/certificates/uopeople-financial-literacy.jpg",
      },
      {
        title: "The Psychology of Teamwork: Understanding Group Dynamics for Success",
        org: "University of the People",
        date: "May 2026",
        image: "/certificates/uopeople-psychology-of-teamwork.jpg",
      },
      {
        title: "Financial Literacy, Budgeting, and Investing Using Quantitative Skills",
        org: "University of the People",
        date: "Apr 2026",
        image: "/certificates/uopeople-budgeting-quantitative-skills.jpg",
      },
      {
        title: "Basics in Human Resource Management",
        org: "UniAthena with Cambridge International Qualifications, UK",
        date: "Jun 2025",
        image: "/certificates/uniathena-human-resource-management.jpg",
      },
    ],
  },
];

type Certificate = (typeof CERTIFICATES)[number]["items"][number];

function CertificateCard({ c }: { c: Certificate }) {
  return (
    <a
      href={c.image}
      target="_blank"
      rel="noreferrer"
      className="group flex overflow-hidden rounded-2xl sm:flex-col border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <img
        src={c.image}
        alt=""
        loading="lazy"
        className="w-28 shrink-0 self-stretch border-r border-border object-cover object-top sm:aspect-[7/5] sm:w-full sm:border-b sm:border-r-0"
      />
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <span className="self-start rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
          {c.date}
        </span>
        <h3 className="mt-2 font-semibold leading-snug sm:mt-4 sm:text-lg">{c.title}</h3>
        <p className="mt-1 flex-1 text-base text-muted-foreground sm:text-sm">{c.org}</p>
        <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:underline sm:mt-4">
          <Award size={16} /> View certificate
        </span>
      </div>
    </a>
  );
}

function CertificateGroup({ group, items }: { group: string; items: Certificate[] }) {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? items : items.slice(0, 3);
  return (
    <div className="mt-8 md:mt-12">
      <h2 className="mb-6 text-2xl font-bold">{group}</h2>
      <div className="grid gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <CertificateCard key={c.image} c={c} />
        ))}
      </div>
      {items.length > 3 && (
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
          className="mt-6 inline-flex items-center rounded-full border-2 border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
        >
          {showAll ? "Show fewer" : `Show all ${items.length}`}
          <span className="sr-only"> certificates in {group}</span>
        </button>
      )}
    </div>
  );
}

function Certificates() {
  return (
    <section className="relative bg-muted py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading
          eyebrow="Certificates"
          title="Courses, programs and awards"
          sub="Select a certificate to see it in full."
        />
        {CERTIFICATES.map((g) => (
          <CertificateGroup key={g.group} {...g} />
        ))}
      </div>
    </section>
  );
}
