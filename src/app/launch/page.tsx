import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  currentMilestoneId,
  demandAnchors,
  keywordTargets,
  launch,
  milestones,
  opsChecklist,
  orderTargets,
} from "@/lib/launch-plan";
import { site } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: "Petalswift Launch Plan · Orders May 1, 2027",
  },
  description:
    "Petalswift ranking and order plan from December 2026 to May 1, 2027. Real keyword targets, monthly SEO KPIs, and Mother’s Day order goals for NYC and Los Angeles.",
  alternates: { canonical: "/launch" },
};

export default function LaunchPage() {
  const activeId = currentMilestoneId();

  return (
    <div className="pt-8 md:pt-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Launch plan", path: "/launch" },
        ])}
      />

      <section className="site-shell pb-12">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-soft/75">
          Launch · {launch.rankingWindow}
        </p>
        <h1 className="font-display mt-4 max-w-4xl text-5xl tracking-[-0.035em] text-ink md:text-7xl">
          Orders open {launch.ordersOpen}. Ranking work runs until then.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {site.officialLine} Petalswift ({site.url}) stays public for
          indexation and local SEO. Checkout unlocks on {launch.ordersOpen},
          eight days before Mother&apos;s Day {launch.mothersDay}. These are the
          real numbers we track until the first paid orders.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/mothers-day"
            className="inline-flex bg-leaf px-7 py-3.5 text-sm text-porcelain transition-colors hover:bg-leaf-deep"
          >
            Mother&apos;s Day hub
          </Link>
          <Link
            href="/readiness"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            Market readiness
          </Link>
          <Link
            href="/order"
            className="inline-flex border border-ink/15 px-7 py-3.5 text-sm text-ink transition-colors hover:border-leaf hover:text-leaf"
          >
            How orders work
          </Link>
        </div>
      </section>

      <section className="site-shell grid gap-4 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Orders open", value: launch.ordersOpen },
          { label: "Mother’s Day", value: launch.mothersDay },
          { label: "Days until orders*", value: String(launch.daysUntilOrders) },
          { label: "Primary season", value: "Mother’s Day week" },
        ].map((stat) => (
          <article
            key={stat.label}
            className="border border-line bg-porcelain/70 p-5"
          >
            <p className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft/75">
              {stat.label}
            </p>
            <p className="mt-3 font-display text-3xl tracking-[-0.03em] text-ink">
              {stat.value}
            </p>
          </article>
        ))}
      </section>
      <p className="site-shell -mt-10 mb-12 text-xs text-ink-soft">
        *Days counted from Dec 6, 2026 plan lock. Recompute in Search Console
        weekly.
      </p>

      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Demand anchors (public estimates)
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-ink-soft md:text-base">
          Head terms are too competitive for a new domain on day one. We use
          them to size the market, then rank on NYC/LA long-tail pages.
        </p>
        <div className="mt-8 overflow-x-auto border border-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-canvas text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft">
              <tr>
                <th className="px-4 py-3 font-medium">Keyword</th>
                <th className="px-4 py-3 font-medium">Monthly searches</th>
                <th className="px-4 py-3 font-medium">How we use it</th>
              </tr>
            </thead>
            <tbody>
              {demandAnchors.map((row) => (
                <tr key={row.keyword} className="border-t border-line">
                  <td className="px-4 py-3 font-medium text-ink">{row.keyword}</td>
                  <td className="px-4 py-3 text-ink">
                    {row.monthlySearches.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-ink-soft">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Ranking goals by May 1, 2027
        </h2>
        <div className="mt-8 overflow-x-auto border border-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-canvas text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft">
              <tr>
                <th className="px-4 py-3 font-medium">Keyword</th>
                <th className="px-4 py-3 font-medium">Est. volume</th>
                <th className="px-4 py-3 font-medium">May 1 rank goal</th>
                <th className="px-4 py-3 font-medium">Primary URL</th>
              </tr>
            </thead>
            <tbody>
              {keywordTargets.map((row) => (
                <tr key={row.keyword} className="border-t border-line">
                  <td className="px-4 py-3 font-medium text-ink">{row.keyword}</td>
                  <td className="px-4 py-3 text-ink">
                    ~{row.monthlySearches.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-ink">{row.may1RankGoal}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={row.primaryUrl}
                      className="text-leaf underline-offset-2 hover:underline"
                    >
                      {row.primaryUrl}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Monthly milestones until orders
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {milestones.map((m) => {
            const active = m.id === activeId;
            return (
              <article
                key={m.id}
                className={`border p-6 ${
                  active
                    ? "border-leaf bg-leaf/5"
                    : "border-line bg-porcelain/60"
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft/75">
                    {m.month}
                  </p>
                  {active ? (
                    <span className="rounded-full bg-leaf px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-porcelain">
                      Current
                    </span>
                  ) : null}
                </div>
                <h3 className="font-display mt-3 text-2xl tracking-[-0.02em] text-ink">
                  {m.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {m.focus}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {m.kpis.map((kpi) => (
                    <li key={kpi.label} className="flex justify-between gap-4">
                      <span className="text-ink-soft">{kpi.label}</span>
                      <span className="font-semibold">{kpi.target}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="site-shell pb-16">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Order targets after launch
        </h2>
        <div className="mt-8 overflow-x-auto border border-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-canvas text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft">
              <tr>
                <th className="px-4 py-3 font-medium">Window</th>
                <th className="px-4 py-3 font-medium">Orders</th>
                <th className="px-4 py-3 font-medium">Organic share</th>
                <th className="px-4 py-3 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {orderTargets.map((row) => (
                <tr key={row.window} className="border-t border-line">
                  <td className="px-4 py-3 font-medium text-ink">{row.window}</td>
                  <td className="px-4 py-3 text-ink">{row.orders}</td>
                  <td className="px-4 py-3 text-ink">{row.organicShare}</td>
                  <td className="px-4 py-3 text-ink-soft">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-shell pb-24">
        <h2 className="font-display text-3xl tracking-[-0.03em] text-ink md:text-4xl">
          Ops checklist before May 1
        </h2>
        <ul className="mt-8 divide-y divide-line border border-line">
          {opsChecklist.map((row) => (
            <li
              key={row.item}
              className="grid gap-2 px-4 py-4 text-sm md:grid-cols-[1fr_120px_140px] md:items-center"
            >
              <span className="text-ink">{row.item}</span>
              <span className="text-ink-soft">{row.owner}</span>
              <span className="font-medium text-ink">{row.due}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
