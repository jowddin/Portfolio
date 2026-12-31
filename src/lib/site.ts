// Editable contact details
export const CONTACT = {
  email: "edu.faisal7@gmail.com",
  github: "https://github.com/jowddin",
  linkedin: "https://www.linkedin.com/in/jowddin",
  facebook: "https://www.facebook.com/jowddin",
  instagram: "https://www.instagram.com/jowddin",
  x: "https://x.com/jowddin",
  location: "Bangladesh",
};

// Every page, in the order of the menu and of the "next page" links.
// "about" is the short text on the home page and in search results.
export const PAGES = [
  { to: "/", label: "Home", about: "Start here." },
  { to: "/about", label: "About", about: "Who I am and what I'm committed to." },
  { to: "/education", label: "Education", about: "My degree and my training." },
  { to: "/skills", label: "Skills", about: "Languages and topics I'm developing." },
  { to: "/projects", label: "Projects", about: "Things I've built and what comes next." },
  { to: "/books", label: "Books", about: "Read or download what I've written." },
  { to: "/experience", label: "Experience", about: "My work with communities." },
  { to: "/certificates", label: "Certificates", about: "Courses, programs and awards." },
  { to: "/goals", label: "Goals", about: "What I can do now and where I'm heading." },
  { to: "/contact", label: "Contact", about: "Send me a message." },
] as const;

export type PagePath = (typeof PAGES)[number]["to"];

// The browser tab title and the text shown when a page is shared
export const pageHead = (title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ],
});
