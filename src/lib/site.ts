import { personal } from "../data";

/** Site-wide identity used by SEO tags, JSON-LD, RSS and llms.txt. */
export const SITE = {
  name: "Mohd Talib",
  title: "Mohd Talib · Engineering Lead · AI Platforms, Security & Reliability",
  description:
    "Engineering Lead building production AI platforms and evaluation systems for NVIDIA, ByteDance, Google and Huawei programs, plus open-source AI and security research. NVIDIA program acceptance: 40% to 95%.",
  shortDescription:
    "AI platforms, evaluation and production automation, plus open-source AI and security research.",
  writingTitle: "Writing & research",
  writingDescription:
    "Essays, research notes and reports by Mohd Talib on AI platforms, evaluation, agent reliability, security and quantitative research.",
  locale: "en",
  ogImage: "/og.png",
  author: personal.name,
  sameAs: [personal.github, personal.linkedin],
} as const;

/** Stable JSON-LD identifiers, so every page points at the same entities. */
export const ids = (site: URL | string) => {
  const origin = new URL(site).origin;
  return {
    person: `${origin}/#person`,
    website: `${origin}/#website`,
  };
};

export const personJsonLd = (site: URL | string) => ({
  "@type": "Person",
  "@id": ids(site).person,
  name: personal.name,
  url: new URL("/", site).href,
  image: new URL(SITE.ogImage, site).href,
  jobTitle: "Engineering Lead",
  email: `mailto:${personal.email}`,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: SITE.sameAs,
  worksFor: { "@type": "Organization", name: "Agents Only Technologies" },
  // Only completed degrees count as alumniOf; the IIT Kharagpur programme runs to 2027.
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Sagar Institute of Technology & Management" },
  ],
  knowsAbout: [
    "AI Evaluation",
    "Media QA Automation",
    "Agentic AI",
    "Multi-Agent Systems",
    "Retrieval-Augmented Generation (RAG)",
    "Large Language Models",
    "LLM Observability",
    "Model Routing",
    "Full-Stack Engineering",
    "FastAPI",
    "Next.js",
    "PostgreSQL",
    "LangGraph",
    "Multi-Tenant Architecture",
    "Software Supply-Chain Security",
    "Rust",
    "Quantitative Research",
  ],
});
