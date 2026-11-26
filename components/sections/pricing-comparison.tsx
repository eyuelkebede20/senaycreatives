import { Section, SectionHeading } from "@/components/ui/section";
import { pricing, services, getServiceMeta, type ServiceKey } from "@/content/pricing";
import { formatETB } from "@/lib/utils";
import { getDict, getLocale } from "@/lib/i18n";

const ROWS = ["landingPage", "businessWebsite", "fullDigitalization", "digitalMarketing"] as const;
const COLS = ["basic", "premium", "platinum"] as const;

// At-a-glance comparison of every productized tier in one table.
export async function PricingComparison() {
  const [locale, t] = await Promise.all([getLocale(), getDict()]);
  const billingLabel = (key: ServiceKey) =>
    services[key].billing === "monthly" ? t.pricingComparison.perMonthShort : t.pricingComparison.oneTimeShort;

  return (
    <Section>
      <SectionHeading
        eyebrow={t.pricingComparison.eyebrow}
        title={t.pricingComparison.title}
        intro={t.pricingComparison.intro}
      />
      <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-paper-dim">
              <th scope="col" className="p-4 font-display font-semibold">{t.pricingComparison.serviceCol}</th>
              {COLS.map((col) => (
                <th key={col} scope="col" className="p-4 font-display font-semibold">
                  {t.pricingTabs.tiers[col]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row} className="border-t border-line">
                <th scope="row" className="p-4 font-medium">
                  {getServiceMeta(row, locale).name}
                  <span className="ml-2 text-xs font-normal text-muted">{billingLabel(row)}</span>
                </th>
                {COLS.map((col) => (
                  <td key={col} className="p-4 whitespace-nowrap text-ink-soft">
                    {formatETB(pricing[row][col].price)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
