export const sectionTones = [
  "base",
  "alt",
  "white",
  "indigo",
  "teal",
  "warm",
  "mesh",
  "glow",
] as const;

export type SectionTone = (typeof sectionTones)[number];

export function sectionBgClass(tone: SectionTone = "base") {
  return `section-shell section-bg-${tone}`;
}
