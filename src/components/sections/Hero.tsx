import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { siteConfig, heroStats } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-end">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
                {siteConfig.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 text-5xl font-semibold tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
                {siteConfig.title}
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                {siteConfig.description}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={siteConfig.primaryCta.href}
                  className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-premium-black transition-transform duration-300 ease-out hover:-translate-y-0.5"
                >
                  {siteConfig.primaryCta.label}
                </a>
                <a
                  href={siteConfig.secondaryCta.href}
                  className="inline-flex items-center justify-center rounded-full border border-border bg-surface/80 px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-300 ease-out hover:border-accent/50 hover:bg-surface"
                >
                  {siteConfig.secondaryCta.label}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="rounded-[2rem] border border-border bg-surface/80 p-8 shadow-premium backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                Launch Baseline
              </p>
              <div className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_24px_rgba(125,211,252,0.8)]" />
            </div>

            <div className="mt-10 space-y-6">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-end justify-between gap-6 border-b border-border/70 pb-4"
                >
                  <span className="text-sm text-muted">{stat.label}</span>
                  <span className="text-right text-2xl font-semibold text-foreground">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm leading-7 text-muted">
              The boilerplate is organized for rapid design-ticket execution without
              mixing layout, motion, and theme concerns.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
