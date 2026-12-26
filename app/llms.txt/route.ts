import { site, SITE_URL } from "@/lib/site";
import { contact } from "@/content/contact";
import { projects } from "@/content/projects";
import { servicePages } from "@/content/service-pages";
import { addOns, CURRENCY, faqs, maintenancePlans, pricing, services, type ServiceKey } from "@/content/pricing";

// Plain-text summary for AI agents (https://llmstxt.org). Built from /content so it
// never drifts from the site. Google ignores this file; some other tools read it.
export const dynamic = "force-static";

const money = (n: number) => `${n.toLocaleString("en-US")} ${CURRENCY}`;
const per = (billing: string) => (billing === "monthly" ? "per month" : "one-time");

function serviceSection(key: ServiceKey): string {
  const meta = services[key];
  if (key === "appDevelopment") return `### ${meta.name}\n${meta.tagline} Quoted after a discovery call.`;
  const plan = pricing[key];
  const tiers = (["basic", "premium", "platinum"] as const).map(
    (tier) => `- ${tier[0].toUpperCase()}${tier.slice(1)}, ${money(plan[tier].price)} ${per(plan.billing)}: ${plan[tier].features.join("; ")}`,
  );
  return `### ${meta.name}\n${meta.tagline}\n${tiers.join("\n")}`;
}

export function GET() {
  const body = [
    `# ${site.name}`,
    `> ${site.description}`,
    `Based in ${contact.address.city}, ${contact.address.country}. Email: ${contact.email}. Start a project: ${SITE_URL}${site.cta.href}`,
    "## Services and prices",
    ...(Object.keys(services) as ServiceKey[]).map(serviceSection),
    "## Service pages",
    servicePages.map((s) => `- [${s.en.name}](${SITE_URL}/services/${s.slug}): ${s.en.description}`).join("\n"),
    "## Maintenance plans",
    maintenancePlans.map((p) => `- ${p.name}, ${money(p.price)} ${per(p.billing)}: ${p.features.join("; ")}`).join("\n"),
    "## Add-ons",
    addOns.map((a) => `- ${a.name}, ${money(a.price)} ${per(a.billing)}`).join("\n"),
    "## Projects",
    projects.map((p) => `- [${p.title}](${SITE_URL}/projects/${p.slug}): ${p.problem}`).join("\n"),
    "## Questions",
    faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n"),
    "## Pages",
    [...site.nav, site.cta].map((n) => `- [${n.label}](${SITE_URL}${n.href})`).join("\n"),
  ].join("\n\n");

  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
