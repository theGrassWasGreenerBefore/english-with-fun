import type { LessonConfig } from "../types/config";
import { slugify } from "./slugify";

export interface SectionHeading {
  readonly id: string;
  readonly title: string;
}

// Mirrors the headings actually rendered on a lesson page: the header and every
// section that renders a SectionTitle. Dialogues sections ignore their config
// title (see skill/layout), so they are skipped.
export function collectSectionHeadings(config: LessonConfig): readonly SectionHeading[] {
  const headings: SectionHeading[] = [];
  for (const section of config) {
    if (section.type === "dialogues") continue;
    if (!("title" in section) || !section.title) continue;
    headings.push({ id: slugify(section.title), title: section.title });
  }
  return headings;
}
