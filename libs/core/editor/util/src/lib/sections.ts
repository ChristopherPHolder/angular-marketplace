import {
  BlockOf,
  ContentBlock,
  emptyBlock,
  nextBlockId,
} from './content-block';

/** A part of a page: how it is arranged, and what stands in it. */
export interface PageSection {
  readonly look: BlockOf<'section'>;
  readonly blocks: readonly ContentBlock[];
}

/**
 * The sections of a page. In its blocks, one of the kind `section` starts each
 * of them. What comes before the first is a section as well, a plain one.
 */
export function sectionsOf(
  blocks: readonly ContentBlock[],
): readonly PageSection[] {
  const sections: { look: BlockOf<'section'>; blocks: ContentBlock[] }[] = [];
  for (const block of blocks) {
    if (block.kind === 'section') {
      sections.push({ look: block, blocks: [] });
      continue;
    }
    if (!sections.length) {
      const look = emptyBlock('section', nextBlockId(blocks));
      sections.push({ look, blocks: [] });
    }
    sections[sections.length - 1].blocks.push(block);
  }
  return sections;
}

/** One list of blocks again. */
export const blocksOf = (
  sections: readonly PageSection[],
): readonly ContentBlock[] =>
  sections.flatMap(({ look, blocks }) => [look, ...blocks]);

/** What the arrangement of a section places: one thing, or several that belong together. */
export interface SectionPart {
  readonly id: string;
  /** Its first heading, such as for a tab. */
  readonly label: string;
  readonly blocks: readonly ContentBlock[];
}

/**
 * Splits a section wherever a line is in it. Without any, every block is a part
 * of its own, because that is what somebody means who puts three pictures in
 * columns.
 */
export function partsOf(
  blocks: readonly ContentBlock[],
): readonly SectionPart[] {
  const groups: ContentBlock[][] = [[]];
  const hasLines = blocks.some(({ kind }) => kind === 'divider');
  for (const block of blocks) {
    if (block.kind === 'divider') groups.push([]);
    else if (hasLines) groups[groups.length - 1].push(block);
    else groups.push([block]);
  }
  return groups
    .filter((group) => group.length)
    .map((group) => ({
      id: group[0].id,
      label: headingOf(group) ?? '',
      blocks: group,
    }));
}

/** For arrangements that write the heading themselves, such as tabs. */
export function withoutHeading({
  blocks,
}: SectionPart): readonly ContentBlock[] {
  const at = blocks.findIndex(({ kind }) => kind === 'heading');
  return at < 0 ? blocks : blocks.toSpliced(at, 1);
}

function headingOf(blocks: readonly ContentBlock[]): string | undefined {
  const heading = blocks.find((block) => block.kind === 'heading');
  return heading?.title;
}
