export const siteConfig = {
  name: "LuxeMotion",
  eyebrow: "Premium Landing Page Boilerplate",
  title: "Cinematic product storytelling built for fast iteration.",
  description:
    "A motion-first Next.js foundation for launching high-end landing pages with scalable sections, reusable animation wrappers, and disciplined performance defaults.",
  primaryCta: {
    label: "Start the first design ticket",
    href: "#features",
  },
  secondaryCta: {
    label: "Review architecture",
    href: "#features",
  },
} as const;

export const heroStats = [
  { label: "Section-first architecture", value: "100%" },
  { label: "Animation baseline", value: "Framer Motion" },
  { label: "Theme posture", value: "Premium dark" },
] as const;

export const featureItems = [
  {
    title: "Section-driven composition",
    description:
      "Each landing page block is isolated in `src/components/sections` so design tickets stay modular and easy to evolve.",
  },
  {
    title: "Motion primitives first",
    description:
      "Shared reveal wrappers centralize scroll-triggered behavior, easing, and reduced-motion handling before custom animation work begins.",
  },
  {
    title: "Theme tokens over ad-hoc styling",
    description:
      "A premium palette of deep blacks, soft grays, and a single accent keeps future tickets visually consistent and easier to scale.",
  },
] as const;
