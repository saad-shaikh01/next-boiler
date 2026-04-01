import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featureItems } from "@/lib/constants";

export function FeatureGrid() {
  return (
    <section id="features" className="pb-24 sm:pb-28 lg:pb-32">
      <Container>
        <SectionHeading
          eyebrow="System Design"
          title="A disciplined base for premium landing page builds."
          description="The initial scaffold separates concerns early so future tickets can focus on visual direction and storytelling instead of refactoring the foundation."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featureItems.map((item, index) => (
            <Reveal
              key={item.title}
              delay={0.06 * index}
              className="rounded-[1.75rem] border border-border bg-surface/70 p-7 shadow-premium backdrop-blur-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 font-mono text-sm text-accent">
                0{index + 1}
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-muted">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
