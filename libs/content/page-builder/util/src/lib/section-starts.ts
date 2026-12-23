import {
  BlockContents,
  BlockKind,
  ContentBlock,
  PageSection,
  blocksOf,
  emptyBlock,
} from '@marketplace/core/editor/util';

type Look = Partial<BlockContents['section']>;

/** A section that is ready to be filled in. */
export interface SectionStart {
  readonly name: string;
  readonly label: string;
  readonly hint: string;
  readonly look: Look;
  readonly kinds: readonly BlockKind[];
}

/** What people put on a page most often. */
export const SECTION_STARTS: readonly SectionStart[] = [
  {
    name: 'text',
    label: 'Text',
    hint: 'A heading and what there is to say',
    look: {},
    kinds: ['heading', 'text'],
  },
  {
    name: 'picture-beside-text',
    label: 'Picture beside a text',
    hint: 'With a button to go on',
    look: { arrangement: 'columns' },
    kinds: ['picture', 'divider', 'heading', 'text', 'button'],
  },
  {
    name: 'reasons',
    label: 'Three reasons',
    hint: 'Short texts side by side',
    look: { arrangement: 'columns', options: { columns: 3 }, ground: 'soft' },
    kinds: [
      ...(['heading', 'text', 'divider'] as const),
      ...(['heading', 'text', 'divider'] as const),
      ...(['heading', 'text'] as const),
    ],
  },
  {
    name: 'call',
    label: 'What to do next',
    hint: 'One sentence and one button',
    look: { ground: 'strong' },
    kinds: ['heading', 'button'],
  },
  {
    name: 'quote',
    label: 'What somebody said',
    hint: 'In their own words',
    look: { ground: 'soft' },
    kinds: ['quote'],
  },
  {
    name: 'questions',
    label: 'Questions and answers',
    hint: 'What people ask before they decide',
    look: {},
    kinds: ['heading', 'questions'],
  },
  {
    name: 'gallery',
    label: 'Pictures',
    hint: 'Several of them at once',
    look: {},
    kinds: ['gallery'],
  },
  {
    name: 'market',
    label: 'From the market',
    hint: 'Listings, a map, a form or something else that lives',
    look: {},
    kinds: ['heading', 'widget'],
  },
];

/** A page that is ready to be filled in, made of those sections. */
export interface PageStart {
  readonly name: string;
  readonly label: string;
  readonly hint: string;
  readonly sections: readonly string[];
}

export const PAGE_STARTS: readonly PageStart[] = [
  {
    name: 'offer',
    label: 'Something on offer',
    hint: 'What it is, why it is good, and where to get it',
    sections: [
      'picture-beside-text',
      'reasons',
      'market',
      'quote',
      'questions',
      'call',
    ],
  },
  {
    name: 'about',
    label: 'About you',
    hint: 'Who you are and how you work',
    sections: ['text', 'gallery', 'picture-beside-text', 'quote', 'call'],
  },
  {
    name: 'answers',
    label: 'Answers',
    hint: 'Everything about one subject',
    sections: ['text', 'questions', 'call'],
  },
  {
    name: 'empty',
    label: 'Empty',
    hint: 'Starts with one text',
    sections: ['text'],
  },
];

/** @param from the number of its first block, so that none of the page has the same id */
export function startSection(
  { look, kinds }: Pick<SectionStart, 'look' | 'kinds'>,
  from: number,
): PageSection {
  const idOf = (index: number) => `b${from + index}`;
  return {
    look: { ...emptyBlock('section', idOf(0)), ...look },
    blocks: kinds.map((kind, index) => emptyBlock(kind, idOf(index + 1))),
  };
}

export function startPage(name: string): readonly ContentBlock[] {
  const { sections } =
    PAGE_STARTS.find((start) => start.name === name) ??
    PAGE_STARTS[PAGE_STARTS.length - 1];
  let from = 1;
  return sections.flatMap((wanted) => {
    const start = SECTION_STARTS.find((one) => one.name === wanted);
    if (!start) return [];
    const section = startSection(start, from);
    from += section.blocks.length + 1;
    return blocksOf([section]);
  });
}
