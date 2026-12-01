import type { Metadata } from "next";

import BookCallLink from "@/components/book-call-link";
import Header from "@/components/header";
import IllustrationCanvas from "@/components/illustrations/illustration-canvas";
import { Reveal } from "@/components/reveal";
import { illustrations, illustrationTiers } from "@/data/illustrations";
import { EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Illustration playground",
  description:
    "Custom illustrations for websites, apps and brands, drawn by Hanabi. Drag around the playground, then see pricing for single pieces, sets and a monthly library.",
  alternates: { canonical: "/illustrations" },
};

export default function IllustrationsPage() {
  return (
    <div className="font-inter bg-[#F6F6F6] text-[#1a1a1a]">
      <Header />

      <main>
        {/* The canvas stays pinned while the pricing sheet slides over it. */}
        <section className="sticky top-0 h-dvh overflow-hidden">
          <IllustrationCanvas items={illustrations} />

          <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center px-4 sm:bottom-8">
            <div className="pointer-events-auto">
              <h1 className="sr-only">Illustration playground</h1>
              <a
                href="#pricing"
                className="group relative inline-flex overflow-hidden rounded-full border border-[#FF2500] px-5 py-1.5 text-lg font-medium text-white shadow-[0_14px_28px_-12px_rgba(255,60,0,0.6)] transition-transform duration-75 active:scale-95"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-[#FF2500] from-30% to-[#FF9900] to-80%"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-[#FF9900] from-30% to-[#FF2500] to-120% opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative text-shadow-[#FF2500] text-shadow-xs">
                  See pricing ↓
                </span>
              </a>
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className="relative z-10 rounded-t-[2.5rem] bg-[#F6F6F6] px-5 pt-20 pb-24 shadow-[0_-24px_60px_-30px_rgba(0,0,0,0.35)] md:pt-24"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center">
            <Reveal>
              <p className="font-mono text-lg font-medium text-[#6C6C6C] uppercase sm:text-xl">
                Pricing
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="pt-4 text-center text-4xl leading-tight font-medium text-balance">
                Custom illustrations for your site, app or brand.{" "}
                <span className="italic">One piece, a set, or monthly.</span>
              </h2>
            </Reveal>

            <ul className="mt-12 grid w-full gap-5 md:grid-cols-3">
              {illustrationTiers.map((tier, idx) => (
                <li key={tier.name}>
                  <Reveal delay={0.06 * idx} className="h-full">
                    <article
                      className={[
                        "relative flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm inset-shadow-sm inset-shadow-black/20",
                        tier.featured
                          ? "gradient-border-4 gradient-border-from-[#FF6B52] gradient-border-to-[#FFC874]"
                          : "",
                      ].join(" ")}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-mono text-sm font-medium tracking-[0.06em] text-[#6C6C6C] uppercase">
                          {tier.name}
                        </h3>
                        {tier.featured ? (
                          <span className="rounded-full bg-linear-to-b from-[#FF2500] to-[#FF9900] px-2.5 py-0.5 text-xs font-medium text-white">
                            Most picked
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-5 flex items-baseline gap-2">
                        <span className="text-5xl font-medium tracking-[-0.05em] tabular-nums">
                          {tier.price}
                        </span>
                        <span className="text-[15px] text-[#6C6C6C]">
                          {tier.unit}
                        </span>
                      </p>
                      <p className="mt-4 text-[17px] leading-snug text-pretty text-[#3A3A3A]">
                        {tier.description}
                      </p>
                      <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-black/10 pt-6 text-[15px] text-[#1a1a1a]">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-linear-to-b from-[#FF2500] to-[#FF9900]"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <BookCallLink className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-linear-to-b from-neutral-900 to-black font-medium text-white inset-shadow-sm inset-shadow-neutral-500 transition-transform duration-75 active:scale-95">
                        Start with {tier.name.toLowerCase()}
                      </BookCallLink>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal delay={0.1}>
              <p className="mt-10 max-w-2xl text-center text-base font-medium text-[#6C6C6C]">
                Need animation, a mascot or something larger? Mail us at{" "}
                <a className="text-foreground" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>{" "}
                for a same-day reply.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
