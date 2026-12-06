import { site, person, projects, services, experience, stack, faq } from "~/lib/profile";

// Plain-text summary for AI assistants (llmstxt.org), built from the same data as the page.
export default defineEventHandler((event) => {
  setHeader(event, "content-type", "text/plain; charset=utf-8");
  const lines = [
    `# ${person.name} (${person.handle})`,
    "",
    `> ${person.summary}`,
    "",
    `${person.available ? "Available for freelance projects." : "Not taking new projects right now."} Contact: Telegram ${person.links.telegram}`,
    "",
    "## Links",
    `- Website: ${site.url}`,
    ...Object.entries(person.links).map(([k, v]) => `- ${k[0].toUpperCase()}${k.slice(1)}: ${v}`),
    "",
    "## What he builds for clients",
    ...services.map((x) => `- ${x.title}: ${x.line}`),
    "",
    "## Projects",
    ...projects.map((p) => `- ${p.name}${p.year ? ` (${p.year})` : ""}: ${p.line}${p.url ? ` ${p.url}` : ""}${p.caseStudy ? ` Case study: ${site.url}${p.caseStudy}` : ""}`),
    "",
    "### PANDA in numbers (from its repository, December 2026)",
    "Built alone by Sardor as CTO: 5 apps in one TypeScript codebase (admin ERP, API, staff app, client app, Telegram Mini App), 17 API modules, 34 PostgreSQL tables over 25 migrations, 5 role-based staff permissions, an audit log, 136 test files, 204 commits. About half of the specified scope is done.",
    "",
    "## Experience",
    ...experience.map((e) => `- ${e.role}, ${e.org?.name ?? e.note}, ${e.when}, ${e.where}`),
    "",
    "## Stack",
    ...stack.map((g) => `- ${g.group}: ${g.items.map((x) => x.name).join(", ")}`),
    "",
    "## FAQ",
    ...faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    `Last updated: ${site.updated}`,
  ];
  return lines.join("\n");
});
