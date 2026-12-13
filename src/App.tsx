import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  ChevronRight,
  Clock,
  Download,
  CalendarClock,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

import {
  personal,
  experience,
  proofMetrics,
  availability,
} from "./data";
import { Hero, WorkSection, ExpertiseSection, LatestWriting } from "./components/PortfolioSections";
import type { PostCard } from "./lib/posts";
import { CountUp, Reveal, ScrollProgress } from "./components/motion";
import { EASE, useSpotlight } from "./components/motion-utils";

/* ──────────────────── Inline brand icons ──────────────────── */

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ──────────────────── Navbar ──────────────────── */

const sectionLinks = ["projects", "experience", "skills", "contact"];
const navLabels: Record<string, string> = { projects: "Work", experience: "Experience", skills: "Expertise", contact: "Contact", writing: "Writing" };

/**
 * The theme class is set before first paint by an inline script in
 * Base.astro. The toggle flips it in the DOM; the sun/moon icons switch
 * through CSS, so server and client markup always match.
 */
function toggleTheme() {
  const dark = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* storage unavailable: the choice lasts for this page only */
  }
}

function ThemeIcon({ size }: { size: number }) {
  return (
    <>
      <Moon size={size} className="theme-icon-moon" aria-hidden="true" />
      <Sun size={size} className="theme-icon-sun" aria-hidden="true" />
    </>
  );
}

type NavbarProps = {
  /** "home" links to in-page sections; other pages link back to /#section. */
  page?: "home" | "writing" | "other";
  /** Show the Writing link (only once something is published). */
  showWriting?: boolean;
};

export function Navbar({ page = "home", showWriting = false }: NavbarProps) {
  const isHome = page === "home";
  const navLinks = showWriting
    ? ["projects", "experience", "writing", "skills", "contact"]
    : sectionLinks;
  const hrefFor = (link: string) =>
    link === "writing" ? "/writing/" : isHome ? `#${link}` : `/#${link}`;
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(page === "writing" ? "writing" : "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    if (!isHome) return () => window.removeEventListener("scroll", handler);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sectionLinks.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handler);
      observer.disconnect();
    };
  }, [isHome]);

  // Close the drawer when desktop navigation replaces it, releasing scroll lock.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", onBreakpointChange);
    return () => desktop.removeEventListener("change", onBreakpointChange);
  }, []);

  // Body scroll lock + Esc-to-close while the drawer is open.
  // Restoring overflow on cleanup is important; a stuck "hidden"
  // state silently breaks the whole page after navigation.
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLButtonElement>("button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
      if (e.key === "Tab") {
        const focusable = menuRef.current?.querySelectorAll<HTMLElement>("a[href], button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-bg/85 backdrop-blur-xl shadow-[0_1px_0_0_rgba(26,24,21,0.06)]"
            : ""
        }`}
      >
        <ScrollProgress />
        <div className="page-container h-16 flex items-center justify-between">
          <a
            href={isHome ? "#top" : "/"}
            className="text-text-bright font-semibold text-lg tracking-tight"
            aria-label="MT / Mohd Talib - Home"
          >
            <span className="text-accent font-mono text-sm mr-2">MT /</span> Mohd Talib
          </a>

          {/* Desktop nav (md+) */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link}
                href={hrefFor(link)}
                className={`relative px-3 py-1.5 text-sm transition-colors rounded-lg ${
                  activeSection === link
                    ? "text-text-bright"
                    : "text-text hover:text-text-bright"
                }`}
                aria-current={activeSection === link ? "true" : undefined}
              >
                {activeSection === link && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative">{navLabels[link]}</span>
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-sm text-text hover:text-text-bright transition-colors rounded-lg hover:bg-bg-card inline-flex items-center gap-1"
            >
              Resume
              <Download size={12} aria-hidden="true" />
            </a>
            <div className="ml-2 flex items-center gap-1.5 border-l border-border pl-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-1.5 rounded-lg text-text-dim hover:text-text-bright hover:bg-bg-card transition-all mr-0.5 cursor-pointer"
                aria-label="Toggle dark mode"
              >
                <ThemeIcon size={15} />
              </button>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-1.5 rounded-lg text-text-dim hover:text-text-bright hover:bg-bg-card transition-all"
              >
                <GitHubIcon size={16} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-1.5 rounded-lg text-text-dim hover:text-text-bright hover:bg-bg-card transition-all"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
            <a
              href={`mailto:${personal.email}`}
              className="ml-2 px-4 py-1.5 text-sm bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-semibold"
            >
              Get in touch
            </a>
          </div>

          {/* Mobile hamburger (< md) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-lg text-text-bright hover:bg-bg-card transition-colors"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer + backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="lg:hidden fixed inset-0 z-[60] bg-text-bright/30 backdrop-blur-sm"
            />
            <motion.div
              ref={menuRef}
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed top-0 right-0 bottom-0 z-[70] w-[86vw] max-w-[340px] bg-bg-card border-l border-border flex flex-col shadow-[0_0_40px_rgba(26,24,21,0.12)]"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-border shrink-0">
                <span className="text-text-bright font-semibold text-base">
                  <span className="text-accent font-mono">{">"}</span> Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center justify-center w-9 h-9 -mr-1.5 rounded-lg text-text-dim hover:text-text-bright hover:bg-bg transition-colors"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-0.5">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href={hrefFor(link)}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-3 text-base rounded-lg transition-colors ${
                      activeSection === link
                        ? "text-text-bright bg-bg font-medium"
                        : "text-text hover:text-text-bright hover:bg-bg"
                    }`}
                  >
                    {navLabels[link]}
                  </a>
                ))}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 text-base text-text hover:text-text-bright rounded-lg hover:bg-bg transition-colors inline-flex items-center justify-between"
                >
                  <span>Resume</span>
                  <Download size={15} aria-hidden="true" className="opacity-70" />
                </a>
                <a
                  href={personal.calendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 text-base text-text hover:text-text-bright rounded-lg hover:bg-bg transition-colors inline-flex items-center justify-between"
                >
                  <span>Book a 15-min call</span>
                  <CalendarClock size={15} aria-hidden="true" className="opacity-70" />
                </a>
              </nav>

              <div className="px-5 py-5 border-t border-border flex flex-col gap-3 shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-text-dim hover:text-text-bright hover:bg-bg transition-colors"
                    >
                      <GitHubIcon size={18} />
                    </a>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-text-dim hover:text-text-bright hover:bg-bg transition-colors"
                    >
                      <LinkedinIcon size={18} />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      toggleTheme();
                      setMobileOpen(false);
                    }}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-text-dim hover:text-text-bright hover:bg-bg transition-colors border border-border cursor-pointer"
                    aria-label="Toggle dark mode"
                  >
                    <ThemeIcon size={18} />
                  </button>
                </div>
                <a
                  href={`mailto:${personal.email}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-colors"
                >
                  <Mail size={16} aria-hidden="true" />
                  Get in touch
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ──────────────────── Hero ──────────────────── */
/**
 * One job: convert a recruiter glance into an email click in 10 seconds.
 * Hierarchy: title → proof → primary CTA. Brand voice is moved to Contact.
 */

/* ──────────────────── Metrics Strip ──────────────────── */
/**
 * Numbers are first-class typography. Tabular nums, no decoration.
 * Sits directly under the hero so a recruiter sees proof above the fold
 * on most laptops.
 */

function MetricsStrip() {
  return (
    <div className="relative border-y border-border bg-bg-card/40">
      <div className="page-container py-8 md:py-10 grid grid-cols-2 md:grid-cols-4 gap-y-7 md:gap-y-8 gap-x-5 md:gap-x-6">
        {proofMetrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
            className="relative"
          >
            <CountUp
              value={m.value}
              className="block tnum text-3xl md:text-[2.6rem] font-extrabold text-text-bright tracking-tight leading-none mb-2.5"
            />
            <div className="text-[11px] uppercase tracking-wider text-accent font-semibold mb-1">
              {m.label}
            </div>
            <div className="text-xs text-text-dim leading-relaxed max-w-[20ch]">
              {m.detail}
            </div>
            {i < proofMetrics.length - 1 && (
              <div className="hidden md:block absolute right-[-12px] top-1 bottom-1 w-px bg-border" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────── Trust Strip ──────────────────── */
/**
 * Quiet wordmark row: what an editorial / audit-firm site does instead
 * of a marquee. No animation, no logos that might break trademark norms.
 */

function TrustStrip() {
  return (
    <div className="py-6 border-b border-border">
      <div className="page-container flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="eyebrow">Enterprise programs supported</p>
        <ul className="trust-list" aria-label="Enterprise program clients">
          {["NVIDIA", "ByteDance", "Google", "Huawei"].map((name, i) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: EASE }}
            >
              {name}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ──────────────────── Experience ──────────────────── */

function ExperienceSection() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="portfolio-section experience-section">
      <div className="portfolio-container">
        <Reveal className="section-heading"><div><p className="eyebrow">02 / Experience</p><h2>Technical leadership.<br /><span>Hands-on delivery.</span></h2></div><p>Architecture, product delivery and engineering ownership across AI and enterprise systems.</p></Reveal>

        <div className="relative">
          <div className="timeline-spine absolute left-[18px] top-4 bottom-4 w-px hidden md:block" />

          <div className="space-y-3">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{ delay: Math.min(i, 4) * 0.05, duration: 0.55, ease: EASE }}
                className="relative md:pl-12"
              >
                <div
                  className={`timeline-dot hidden md:block ${exp.current ? "is-current" : ""} ${expanded === i ? "is-open" : ""}`}
                  aria-hidden="true"
                />

                <div
                  className={`exp-card ${exp.current ? "is-current" : ""} ${expanded === i ? "is-open" : ""}`}
                  data-spotlight
                >
                <button
                  type="button"
                  aria-expanded={expanded === i}
                  aria-controls={`exp-${i}-detail`}
                  className="exp-toggle"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div className="p-5 md:px-6 flex flex-col sm:flex-row items-start sm:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-text-bright font-semibold text-base">
                          {exp.role}
                        </h3>
                        {exp.badge && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gradient-to-r from-accent/20 to-purple/25 text-accent border border-accent/20">
                            {exp.badge}
                          </span>
                        )}
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-green-dim text-green border border-green/20">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-dim">
                        <span className="text-text font-medium">{exp.company}</span>
                        <span>{exp.type}</span>
                        <span className="flex items-center gap-1">
                          <MapPin size={10} aria-hidden="true" />
                          {exp.location}
                          {exp.remote && " (Remote)"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="tnum text-[11px] text-text-dim font-mono px-2 py-0.5 rounded bg-bg border border-border">
                        {exp.period}
                      </span>
                      <ChevronRight
                        size={16}
                        className={`text-text-dim transition-transform duration-300 ${
                          expanded === i ? "rotate-90 text-accent" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>

                <div id={`exp-${i}-detail`}>
                <AnimatePresence initial={false}>
                  {expanded === i && (
                    <motion.div
                      key="detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mx-5 md:mx-6 pb-5 border-t border-border pt-4">
                        <ul className="space-y-2 mb-4">
                          {exp.bullets.map((bullet, j) => (
                            <li
                              key={j}
                              className="flex gap-2 text-sm text-text leading-relaxed"
                            >
                              <ChevronRight
                                size={14}
                                className="text-accent shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        {exp.tags && (
                          <div className="flex flex-wrap gap-1.5">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded text-[10px] font-mono text-text-dim bg-bg border border-border"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── Contact ──────────────────── */
/**
 * Brand voice lives here, not in the hero. The hero is for proof;
 * the closer is for personality. One large CTA, one response-time
 * line, explicit geography, secondary links.
 */

function ContactSection() {
  return (
    <section id="contact" className="portfolio-section contact-section">
      <Reveal className="max-w-3xl mx-auto" y={28}>
        <div className="relative p-6 sm:p-10 md:p-16 rounded-2xl bg-bg-card border border-border overflow-hidden text-center contact-card-glow" data-spotlight>
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/8 blur-[100px] pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-purple/8 blur-[80px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <p className="text-accent font-mono text-xs uppercase tracking-[0.22em] mb-4">
              What's next
            </p>

            <h2 className="text-[1.75rem] sm:text-3xl md:text-5xl font-extrabold text-text-bright mb-4 tracking-tight leading-[1.05]">
              Have a platform
              <br />
              <span className="gradient-text">worth building?</span>
            </h2>

            <p className="text-text mb-8 leading-relaxed max-w-lg mx-auto">
              I’m interested in roles with meaningful ownership across AI platforms, evaluation and enterprise products. Tell me about the problem, the team and the scope.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-6">
              <a
                href={`mailto:${personal.email}?subject=Re%3A%20your%20portfolio&body=Hi%20Mohd%2C%0A%0A`}
                className="group flex items-center gap-2 px-5 sm:px-7 py-3.5 bg-accent text-white rounded-xl font-semibold hover:bg-accent/90 transition-all hover:shadow-[0_8px_32px_rgba(184,102,45,0.32)] max-w-full"
              >
                <Mail size={18} aria-hidden="true" />
                <span className="hidden sm:inline">{personal.email}</span>
                <span className="sm:hidden">Email me</span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
              <a
                href={personal.calendar}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3.5 bg-bg border border-border text-text-bright rounded-xl font-semibold hover:border-border-hover hover:bg-bg-card-hover transition-all"
              >
                <CalendarClock size={18} aria-hidden="true" />
                Book a 15-minute call
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Availability detail */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-text-dim mb-6">
              <span className="flex items-center gap-1.5">
                <Clock size={12} aria-hidden="true" />
                {availability.responseTime}
              </span>
              <span className="hidden md:inline text-text-dim/40">·</span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} aria-hidden="true" />
                Based in {availability.base}
              </span>
              <span className="hidden md:inline text-text-dim/40">·</span>
              <span>
                Open to relocation:{" "}
                <span className="text-text">
                  {availability.relocateTo.join(", ")}
                </span>
              </span>
            </div>

            <div className="flex justify-center gap-3">
              {[
                { icon: GitHubIcon, href: personal.github, label: "GitHub" },
                { icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-bg border border-border text-text hover:text-text-bright hover:border-border-hover transition-all"
                >
                  <Icon size={16} />
                  <span className="text-sm">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ──────────────────── Footer ──────────────────── */

export function Footer() {
  return (
    <footer className="py-8 md:py-10 border-t border-border">
      <div className="page-container">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-text-bright font-semibold text-sm mb-1">
              <span className="text-accent font-mono">{">"}</span> {personal.name}
            </div>
            <p className="text-xs text-text-dim">
              Engineering Lead · AI Platforms &amp; Infrastructure · Applied AI Systems.
            </p>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-text-dim hover:text-text-bright inline-flex items-center gap-1 mt-1 transition-colors"
            >
              <Download size={11} aria-hidden="true" />
              Download resume (PDF)
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-text-dim hover:text-text-bright transition-colors"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-text-dim hover:text-text-bright transition-colors"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="text-text-dim hover:text-text-bright transition-colors"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
            <span className="text-text-dim text-[10px] font-mono ml-2 tnum">
              2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────── App ──────────────────── */

/** Spotlight + motion config for islands outside the home page. */
export function SiteChrome({ page, showWriting }: NavbarProps) {
  useSpotlight();
  return (
    <MotionConfig reducedMotion="user">
      <Navbar page={page} showWriting={showWriting} />
    </MotionConfig>
  );
}

export default function App({ latest = [] }: { latest?: PostCard[] }) {
  useSpotlight();
  return (
    <MotionConfig reducedMotion="user">
    <div className="relative">
      <Navbar page="home" showWriting={latest.length > 0} />
      <main id="main-content">
      <Hero />
      <MetricsStrip />
      <TrustStrip />
      <WorkSection />
      {latest.length > 0 && <LatestWriting posts={latest} />}
      <ExperienceSection />
      <ExpertiseSection />
      <ContactSection />
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
}
