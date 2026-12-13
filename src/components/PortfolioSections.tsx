import {
  ArrowDown,
  ArrowUpRight,
  Download,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { Fragment } from "react";
import { motion } from "framer-motion";
import { projects, skills, executiveEducation, education } from "../data";
import { caseStudies } from "../case-studies";
import { CountUp, Reveal } from "./motion";
import { EASE } from "./motion-utils";
import type { PostCard } from "../lib/posts";

const heroLines = [
  { words: ["Engineering", "AI"], accent: false },
  { words: ["for", "production."], accent: true },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease: EASE },
});

const highlights = [
  {
    name: "MediaHub",
    id: "work-mediahub",
    category: "AI data operations",
    company: "Agents Only Technologies",
    metric: "40% → 95%",
    metricLabel: "NVIDIA program acceptance",
    secondary: "~90% fewer manual technical checks · 10,000+ contributors across projects in 2026",
    summary:
      "A reusable audio and video operations platform for programs supporting NVIDIA, ByteDance, Google and Huawei. Configurable validation connects contributor uploads to technical QA, review and delivery.",
    flow: ["Collect", "Validate", "Review", "Deliver"],
  },
  {
    name: "Prometheus RCA",
    id: "work-prometheus-rca",
    category: "Applied AI & observability",
    company: "TheAgentic AI",
    metric: "7",
    metricLabel: "connected operational tools",
    secondary: "Topology, telemetry, code and human context",
    summary:
      "An AI-assisted investigation platform that connects fragmented incident evidence. Groups cascading alerts, compares cause hypotheses and collaborates with engineers before publishing findings.",
    flow: ["Alerts", "Topology", "Investigate", "Postmortem"],
  },
  {
    name: "Dumroo 2.0",
    id: "work-dumroo",
    category: "AI product & model economics",
    company: "Dumroo.ai",
    metric: "50%",
    metricLabel: "lower inference costs",
    secondary: "6 US districts · 10+ schools in 6 months",
    summary:
      "An AI learning and assessment platform launched in four weeks. RAG, model routing and caching doubled insight accuracy and halved model costs; an internal platform cut school onboarding time 10x.",
    flow: ["Onboard", "Retrieve", "Route", "Evaluate"],
  },
];

export function Hero() {
  return (
    <section id="top" className="portfolio-hero">
      <div className="hero-backdrop" aria-hidden="true">
        <span className="hero-orb hero-orb-a" />
        <span className="hero-orb hero-orb-b" />
      </div>
      <div className="portfolio-container">
        <motion.div className="hero-intro" {...rise(0)}>
          <p className="eyebrow">Mohd Talib / Engineering Lead</p>
          <span className="availability-note">
            <span aria-hidden="true" /> Open to international opportunities
          </span>
        </motion.div>
        <div className="hero-layout">
          <div>
            {/* Real spaces between words and lines, so the heading's text
                reads "Engineering AI for production." to crawlers. */}
            <h1>
              {heroLines.map((line, li) => (
                <span
                  key={li}
                  className={`hero-line ${line.accent ? "hero-accent" : ""}`}
                >
                  {li > 0 && " "}
                  {line.words.map((word, wi) => (
                    <Fragment key={word}>
                      {wi > 0 && " "}
                      <motion.span
                        className="hero-word"
                        {...rise(0.08 + (li * 2 + wi) * 0.09)}
                      >
                        {word}
                      </motion.span>
                    </Fragment>
                  ))}
                </span>
              ))}
            </h1>
            <motion.div {...rise(0.5)}>
            <p className="hero-position">
              AI Platforms &amp; Infrastructure · Applied AI Systems
            </p>
            <p className="hero-description">
              I connect architecture, evaluation and delivery to build useful AI
              products. My work improves data quality, lowers inference costs
              and turns complex enterprise workflows into reusable platforms.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="portfolio-button primary">
                Explore selected work <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-button secondary"
              >
                Download résumé <Download size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="hero-location">
              Based in India · Remote collaboration with international teams
            </p>
            </motion.div>
          </div>
          <motion.aside
            className="hero-brief"
            aria-label="Selected platform work"
            data-spotlight
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          >
            <div className="brief-header">
              <span className="eyebrow">Selected systems</span>
              <span className="brief-index">01—03</span>
            </div>
            {highlights.map((work, i) => (
              <motion.a
                key={work.name}
                href={`#${work.id}`}
                className="brief-project"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.1, ease: EASE }}
              >
                <span className="brief-number">0{i + 1}</span>
                <span>
                  <strong>{work.name}</strong>
                  <small>{work.category}</small>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </motion.a>
            ))}
            <div className="brief-footer">
              <span className="eyebrow">Current role</span>
              <p>
                Engineering Lead
                <br />
                <strong>Agents Only Technologies</strong>
                <span>Part of TP</span>
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

export function WorkSection() {
  const additional = projects.filter(
    (p) => ["AI Arena", "OpenFishh", "Wheeldrift", "TalPred AI"].includes(p.name),
  );
  const other = projects.filter(
    (p) =>
      !highlights.some((h) => h.name === p.name) && !additional.includes(p),
  );
  return (
    <section id="projects" className="portfolio-section">
      <div className="portfolio-container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2>
              Systems with a purpose.
              <br />
              <span>Outcomes you can inspect.</span>
            </h2>
          </div>
          <p>
            Business context, implementation and the engineering decisions
            behind the result.
          </p>
        </Reveal>
        <div className="work-list">
          {highlights.map((work, i) => (
            <Reveal as="article" key={work.name} className="work-card" y={28}>
              <div id={work.id} className="work-anchor" aria-hidden="true" />
              <div className="work-spotlight" data-spotlight>
              <div className="work-card-body">
                <div className="work-context">
                  <p className="eyebrow">
                    0{i + 1} / {work.category}
                  </p>
                  <h3>{work.name}</h3>
                  <p className="work-company">{work.company}</p>
                  <p className="work-summary">{work.summary}</p>
                </div>
                <div className="work-result">
                  {work.metric.includes("→") ? (
                    <span className="work-metric tnum work-metric-long">
                      {work.metric}
                    </span>
                  ) : (
                    <CountUp
                      value={work.metric}
                      className="work-metric tnum"
                    />
                  )}
                  <p>{work.metricLabel}</p>
                  <small>{work.secondary}</small>
                </div>
              </div>
              </div>
              <motion.ol
                className="work-flow"
                aria-label={`${work.name} workflow`}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{ staggerChildren: 0.12, delayChildren: 0.15 }}
              >
                {work.flow.map((step, n) => (
                  <motion.li
                    key={step}
                    variants={{
                      hidden: { opacity: 0, x: -8 },
                      shown: { opacity: 1, x: 0 },
                    }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <span className="flow-number">0{n + 1}</span>
                    <span>{step}</span>
                  </motion.li>
                ))}
              </motion.ol>
              <details className="work-details">
                <summary>
                  Architecture &amp; engineering decisions{" "}
                  <span className="details-indicator" aria-hidden="true">
                    +
                  </span>
                </summary>
                <dl className="case-study-grid">
                  {(
                    [
                      ["Problem", "problem"],
                      ["Implementation", "approach"],
                      ["Engineering decisions", "decisions"],
                      ["Results & context", "outcome"],
                    ] as const
                  ).map(([label, field]) => (
                    <div key={field}>
                      <dt>{label}</dt>
                      <dd>{caseStudies[work.name][field]}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            </Reveal>
          ))}
        </div>
        <div className="additional-work">
          {additional.map((project, i) => (
            <Reveal
              as="article"
              key={project.name}
              className="supporting-project"
              delay={(i % 2) * 0.08}
            >
              <div className="supporting-inner" data-spotlight>
              <p className="eyebrow">
                {project.name === "OpenFishh"
                  ? "Open-source research"
                  : project.name === "Wheeldrift"
                    ? "Open-source security"
                    : project.name === "TalPred AI"
                      ? "Quant research"
                      : "Evaluation systems"}
              </p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Explore repository{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {!project.github && (
                <span className="supporting-note">
                  Model comparison · Controlled assessment · Scoring
                </span>
              )}
              </div>
            </Reveal>
          ))}
        </div>
        <details className="more-work">
          <summary>
            <span>
              More product &amp; open-source work{" "}
              <span className="more-count">{other.length}</span>
            </span>
            <span className="details-indicator" aria-hidden="true">+</span>
          </summary>
          <div className="other-work-grid">
            {other.map((project) => (
              <article key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="flex gap-4 mt-3">
                  {project.live && (
                    <a
                      className="text-link"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name}`}
                    >
                      Visit project{" "}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      className="text-link"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} repository`}
                    >
                      Repository <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}

export function ExpertiseSection() {
  return (
    <section id="skills" className="portfolio-section expertise-section">
      <div className="portfolio-container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">03 / Engineering scope</p>
            <h2>
              Depth across the
              <br />
              <span>platform lifecycle.</span>
            </h2>
          </div>
          <p>
            Hands-on implementation, architectural judgment and technical
            leadership.
          </p>
        </Reveal>
        <div className="expertise-list">
          {Object.entries(skills).map(([category, items], i) => (
            <Reveal key={category} className="expertise-row" delay={i * 0.05} y={12}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{category}</h3>
              <ul className="skill-chips" aria-label={category}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="education-panel">
          <div className="education-icon">
            <GraduationCap size={22} aria-hidden="true" />
          </div>
          <div>
            <p className="eyebrow">Technology leadership</p>
            <h3>{executiveEducation.school}</h3>
            <p>
              <strong>{executiveEducation.program}</strong> ·{" "}
              {executiveEducation.department}
            </p>
            <p className="education-period">{executiveEducation.period}</p>
            <a
              href="https://online.iitkgp.ac.in/executive-program-technology-and-ai-leadership"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Programme details <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <p className="degree-note">
              {education.degree} · {education.school} · {education.year}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LatestWriting({ posts }: { posts: PostCard[] }) {
  return (
    <section id="writing" className="portfolio-section writing-teaser">
      <div className="portfolio-container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">Writing &amp; research</p>
            <h2>
              Notes from the work.
              <br />
              <span>Evidence over opinion.</span>
            </h2>
          </div>
          <a href="/writing/" className="text-link">
            All writing <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </Reveal>
        <div className="post-grid">
          {posts.slice(0, 3).map((post, i) => (
            <Reveal as="article" key={post.url} className="post-card" delay={i * 0.06}>
              <a href={post.url} className="post-card-link" data-spotlight>
                <p className="eyebrow">
                  {post.type} · {post.date}
                </p>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
                <span className="post-card-meta">
                  {post.minutes} min read <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
