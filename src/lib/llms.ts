import { personal, experience, projects, proofMetrics, skills } from "../data";
import { SITE } from "./site";

/** A factual, plain-text profile, shared by llms.txt and llms-full.txt. */
export function profileMarkdown(origin: string) {
  const metrics = proofMetrics.map((m) => `- ${m.value} ${m.label.toLowerCase()}: ${m.detail}`).join("\n");
  const roles = experience
    .map(
      (e) =>
        `### ${e.role}, ${e.company} (${e.period})\n${e.location}${e.remote ? " (remote)" : ""}\n\n` +
        e.bullets.map((b) => `- ${b}`).join("\n"),
    )
    .join("\n\n");
  const work = projects
    .map((p) => `- **${p.name}**: ${p.description}${p.github ? ` Repository: ${p.github}` : ""}${p.live ? ` Live: ${p.live}` : ""}`)
    .join("\n");
  const skillLines = Object.entries(skills).map(([k, v]) => `- ${k}: ${v.join(", ")}`).join("\n");
  return { metrics, roles, work, skillLines, origin };
}

export const header = (origin: string) => `# ${SITE.name}

> ${personal.name} is an Engineering Lead for AI platforms, security and reliability, and a former Head of AI, based in ${personal.location}. Work: building production AI platforms and evaluation systems for enterprise programs supporting NVIDIA, ByteDance, Google and Huawei, and publishing open-source research on AI security, multi-agent systems and quantitative finance.

Canonical site: ${origin}/
Contact: ${personal.email} · LinkedIn: ${personal.linkedin} · GitHub: ${personal.github}
`;
