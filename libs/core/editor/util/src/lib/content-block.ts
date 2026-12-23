import {
  Condition,
  Options,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { Picture } from '@marketplace/core/media/util';
import { EMPTY_TEXT, RichText, toPlainText } from './rich-text';

/** How far a block reaches: as wide as the text, wider, or from edge to edge. */
export const BLOCK_WIDTHS = ['text', 'wide', 'full'] as const;
export type BlockWidth = (typeof BLOCK_WIDTHS)[number];

export const NOTICE_TONES = ['info', 'success', 'warning', 'danger'] as const;
export type NoticeTone = (typeof NOTICE_TONES)[number];

/** What a section stands on: the page itself, a color or a picture. */
export const SECTION_GROUNDS = ['plain', 'soft', 'strong', 'picture'] as const;
export type SectionGround = (typeof SECTION_GROUNDS)[number];

/** A title with a text below: a step, or a question and its answer. */
export interface TitledText {
  readonly title: string;
  readonly text: string;
}

/** What each kind of block holds. */
export interface BlockContents {
  readonly text: { readonly text: RichText };
  readonly heading: { readonly title: string; readonly level: 2 | 3 };
  readonly picture: {
    readonly picture?: Picture;
    readonly caption: string;
    readonly width: BlockWidth;
  };
  readonly gallery: {
    readonly pictures: readonly Picture[];
    readonly columns: number;
  };
  readonly quote: { readonly quote: string; readonly by: string };
  readonly steps: { readonly items: readonly TitledText[] };
  readonly questions: { readonly items: readonly TitledText[] };
  readonly table: {
    /** The first row holds the names of the columns. */
    readonly rows: readonly (readonly string[])[];
    readonly caption: string;
  };
  readonly notice: {
    readonly title: string;
    readonly text: string;
    readonly tone: NoticeTone;
  };
  readonly button: { readonly label: string; readonly link: string };
  readonly video: {
    readonly address: string;
    readonly title: string;
    readonly poster?: Picture;
  };
  readonly divider: object;
  /** Anything a market has: listings, a form, a map. */
  readonly widget: { readonly placement: WidgetPlacement };
  /** Starts a section of a page: everything up to the next one is in it. */
  readonly section: {
    /** For the people who build the page. Never shown. */
    readonly name: string;
    /** Of the arrangement that places what is in it, such as `columns`. */
    readonly arrangement: string;
    readonly options: Options;
    readonly ground: SectionGround;
    readonly picture?: Picture;
    /** Who sees it, and when. Everybody and always, when it is missing. */
    readonly when?: Condition;
  };
}

export type BlockKind = keyof BlockContents;

export type BlockOf<Kind extends BlockKind> = {
  readonly [One in Kind]: {
    /** Different from the others in the same content. Never shown. */
    readonly id: string;
    readonly kind: One;
  } & BlockContents[One];
}[Kind];

/**
 * A part of an article or a page, as data. Like `RichText` there is no HTML in
 * it: every page draws it in its own way, and nothing in it can run.
 */
export type ContentBlock = BlockOf<BlockKind>;

/** What a new one starts with. */
const EMPTY: { readonly [Kind in BlockKind]: BlockContents[Kind] } = {
  text: { text: EMPTY_TEXT },
  heading: { title: '', level: 2 },
  picture: { caption: '', width: 'text' },
  gallery: { pictures: [], columns: 3 },
  quote: { quote: '', by: '' },
  steps: { items: [{ title: '', text: '' }] },
  questions: { items: [{ title: '', text: '' }] },
  table: {
    rows: [
      ['', ''],
      ['', ''],
    ],
    caption: '',
  },
  notice: { title: '', text: '', tone: 'info' },
  button: { label: '', link: '' },
  video: { address: '', title: '' },
  divider: {},
  widget: { placement: { widget: '' } },
  section: { name: '', arrangement: 'stack', options: {}, ground: 'plain' },
};

export const BLOCK_KINDS = Object.keys(EMPTY) as readonly BlockKind[];
/** What people can put into a text. Only pages have sections. */
export const WRITING_KINDS = BLOCK_KINDS.filter((kind) => kind !== 'section');

export function emptyBlock<Kind extends BlockKind>(
  kind: Kind,
  id: string,
): BlockOf<Kind> {
  return { id, kind, ...EMPTY[kind] } as BlockOf<Kind>;
}

/** An id that none of the others has, and none of these. */
export function nextBlockId(
  blocks: readonly ContentBlock[],
  taken: readonly string[] = [],
): string {
  const numbers = [...blocks.map(({ id }) => id), ...taken].map((id) =>
    Number(/^b(\d+)$/.exec(id)?.[1] ?? 0),
  );
  return `b${Math.max(0, ...numbers) + 1}`;
}

/** Every word in it, for search, counting and comparing. */
export function wordsOfBlock(block: ContentBlock): string {
  switch (block.kind) {
    case 'text':
      return toPlainText(block.text);
    case 'heading':
      return block.title;
    case 'picture':
      return lines(block.picture?.alt, block.caption);
    case 'gallery':
      return lines(...block.pictures.map(({ alt }) => alt));
    case 'quote':
      return lines(block.quote, block.by);
    case 'steps':
    case 'questions':
      return lines(...block.items.flatMap(({ title, text }) => [title, text]));
    case 'table':
      return lines(block.caption, ...block.rows.map((row) => row.join(' · ')));
    case 'notice':
      return lines(block.title, block.text);
    case 'button':
      return block.label;
    case 'video':
      return block.title;
    default:
      return '';
  }
}

export function wordsOfBlocks(blocks: readonly ContentBlock[]): string {
  return lines(...blocks.map(wordsOfBlock));
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

/** Whether readers would see nothing of it. */
export function isEmptyBlock(block: ContentBlock): boolean {
  switch (block.kind) {
    case 'text':
      return (
        !toPlainText(block.text).trim() &&
        !block.text.lines.some(({ picture }) => picture)
      );
    case 'picture':
      return !block.picture;
    case 'gallery':
      return !block.pictures.length;
    case 'video':
      return !block.address;
    case 'widget':
      return !block.placement.widget;
    case 'button':
      return !block.label.trim() || !block.link;
    case 'divider':
    case 'section':
      return false;
    default:
      return !wordsOfBlock(block).replace(/[\s·]/g, '');
  }
}

const lines = (...all: readonly (string | undefined)[]) =>
  all.filter(Boolean).join('\n');
