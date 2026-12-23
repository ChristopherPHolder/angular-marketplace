import {
  ContentBlock,
  PageSection,
  blocksOf,
  nextBlockId,
} from '@marketplace/core/editor/util';
import { SectionStart, startSection } from './section-starts';

type Sections = readonly PageSection[];

/** What a change leads to, and the section to go on with. */
export interface SectionEdit {
  readonly sections: Sections;
  readonly current?: string;
}

/** Below another one, or at the end. */
export function addSection(
  sections: Sections,
  start: Pick<SectionStart, 'look' | 'kinds'>,
  after?: string,
): SectionEdit {
  const added = startSection(start, freeNumber(blocksOf(sections)));
  const at = placeOf(sections, after);
  return {
    sections: sections.toSpliced(at < 0 ? sections.length : at + 1, 0, added),
    current: added.look.id,
  };
}

/** Right below the one it is a copy of. */
export function copySection(sections: Sections, id: string): SectionEdit {
  const at = placeOf(sections, id);
  const section = sections[at];
  if (!section) return { sections };
  let from = freeNumber(blocksOf(sections));
  const renamed = <Block extends ContentBlock>(block: Block): Block => ({
    ...block,
    id: `b${from++}`,
  });
  const copy: PageSection = {
    look: renamed(section.look),
    blocks: section.blocks.map(renamed),
  };
  return {
    sections: sections.toSpliced(at + 1, 0, copy),
    current: copy.look.id,
  };
}

/** The one that takes its place is next. */
export function removeSection(sections: Sections, id: string): SectionEdit {
  const at = placeOf(sections, id);
  if (at < 0) return { sections };
  const left = sections.toSpliced(at, 1);
  return { sections: left, current: (left[at] ?? left[at - 1])?.look.id };
}

/** In the order of these ids, after somebody dragged one. */
export function sortSections(
  sections: Sections,
  ids: readonly string[],
): Sections {
  return sections.toSorted(
    (one, other) => ids.indexOf(one.look.id) - ids.indexOf(other.look.id),
  );
}

export function changeSection(
  sections: Sections,
  id: string,
  change: (section: PageSection) => PageSection,
): Sections {
  return sections.map((section) =>
    section.look.id === id ? change(section) : section,
  );
}

/** Takes a block out of its section, to the end of another one. */
export function moveBlockTo(
  sections: Sections,
  block: string,
  section: string,
): Sections {
  const moved = sections
    .flatMap(({ blocks }) => blocks)
    .find(({ id }) => id === block);
  if (!moved) return sections;
  return sections.map(({ look, blocks }) => {
    const others = blocks.filter(({ id }) => id !== block);
    return {
      look,
      blocks: look.id === section ? [...others, moved] : others,
    };
  });
}

const placeOf = (sections: Sections, id: string | undefined) =>
  sections.findIndex(({ look }) => look.id === id);

const freeNumber = (blocks: readonly ContentBlock[]) =>
  Number(nextBlockId(blocks).slice(1));

/** What people call it: what somebody named it, or its first heading. */
export function nameOfSection({ look, blocks }: PageSection): string {
  const heading = blocks.find(
    (block) => block.kind === 'heading' && block.title.trim(),
  );
  return look.name.trim() || (heading?.kind === 'heading' ? heading.title : '');
}
