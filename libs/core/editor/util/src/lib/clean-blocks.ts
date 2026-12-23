import {
  Condition,
  Options,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import {
  BLOCK_KINDS,
  BLOCK_WIDTHS,
  BlockContents,
  BlockKind,
  ContentBlock,
  NOTICE_TONES,
  SECTION_GROUNDS,
  TitledText,
  nextBlockId,
} from './content-block';
import { cleanPicture, cleanText, isRecord, safeLink } from './safe';

type Raw = Readonly<Record<string, unknown>>;

/** More than anybody can read, and few enough to draw. */
const MOST_BLOCKS = 200;
const MOST_COLUMNS = 12;
const LAYOUT_NAME = /^[a-z0-9-]+$/;
const WIDGET_NAME = /^[a-z0-9-]+(\/[a-z0-9-]+){2}$/;

/** What of each kind can be used. Without a part it needs, there is nothing. */
const READ: {
  readonly [Kind in BlockKind]: (block: Raw) => BlockContents[Kind] | undefined;
} = {
  text: ({ text }) => ({ text: cleanText(text) }),
  heading: ({ title, level }) => ({
    title: words(title),
    level: level === 3 ? 3 : 2,
  }),
  picture: ({ picture, caption, width }) => ({
    ...withPicture('picture', picture),
    caption: words(caption),
    width: BLOCK_WIDTHS.find((one) => one === width) ?? 'text',
  }),
  gallery: ({ pictures, columns }) => ({
    pictures: list(pictures).flatMap((one) => cleanPicture(one) ?? []),
    columns: Math.min(6, Math.max(1, Math.round(Number(columns)) || 3)),
  }),
  quote: ({ quote, by }) => ({ quote: words(quote), by: words(by) }),
  steps: ({ items }) => ({ items: list(items).flatMap(titledText) }),
  questions: ({ items }) => ({ items: list(items).flatMap(titledText) }),
  table: ({ rows, caption }) => ({
    rows: evenRows(rows),
    caption: words(caption),
  }),
  notice: ({ title, text, tone }) => ({
    title: words(title),
    text: words(text),
    tone: NOTICE_TONES.find((one) => one === tone) ?? 'info',
  }),
  button: ({ label, link }) => ({
    label: words(label),
    link: safeLink(link) ?? '',
  }),
  video: ({ address, title, poster }) => ({
    address: safeLink(address) ?? '',
    title: words(title),
    ...withPicture('poster', poster),
  }),
  divider: () => ({}),
  widget: ({ placement }) => {
    const cleaned = cleanPlacement(placement);
    return cleaned && { placement: cleaned };
  },
  section: ({ name, arrangement, options, ground, picture, when }) => ({
    name: words(name),
    arrangement: LAYOUT_NAME.test(words(arrangement))
      ? words(arrangement)
      : 'stack',
    options: isRecord(options) ? (options as Options) : {},
    ground: SECTION_GROUNDS.find((one) => one === ground) ?? 'plain',
    ...withPicture('picture', picture),
    ...cleanWhen(when),
  }),
};

/**
 * Keeps the blocks that are known to be harmless and drops the rest, like
 * `cleanText()`. An id that is missing or there twice is replaced.
 */
export function cleanBlocks(value: unknown): readonly ContentBlock[] {
  const cleaned: ContentBlock[] = [];
  for (const block of list(value).slice(0, MOST_BLOCKS)) {
    if (!isRecord(block)) continue;
    const kind = BLOCK_KINDS.find((one) => one === block['kind']);
    const contents = kind && READ[kind](block);
    if (!contents) continue;
    const { id } = block;
    const isFree =
      typeof id === 'string' && id && !cleaned.some((one) => one.id === id);
    cleaned.push({
      id: isFree ? id : nextBlockId(cleaned),
      kind,
      ...contents,
    } as ContentBlock);
  }
  return cleaned;
}

const words = (value: unknown) => (typeof value === 'string' ? value : '');

const list = (value: unknown): readonly unknown[] =>
  Array.isArray(value) ? value : [];

function cleanPlacement(value: unknown): WidgetPlacement | undefined {
  if (!isRecord(value)) return undefined;
  const { widget, design, options, label, only, when } = value;
  if (typeof widget !== 'string' || !WIDGET_NAME.test(widget)) return undefined;
  return {
    widget,
    ...(typeof design === 'string' && { design }),
    ...(isRecord(options) && { options: options as Options }),
    ...(typeof label === 'string' && { label }),
    ...((only === 'phone' || only === 'desktop') && { only }),
    ...cleanWhen(when),
  };
}

/**
 * A condition that isn't one would show a part to everybody that somebody meant
 * for a few, so what can't be read is kept as something that never holds.
 */
function cleanWhen(value: unknown): { readonly when?: Condition } {
  if (value === undefined || value === null) return {};
  const isFine =
    isRecord(value) &&
    [value['audiences'], value['listingTypes']].every(
      (names) => names === undefined || Array.isArray(names),
    );
  return { when: isFine ? (value as Condition) : { audiences: [''] } };
}

function withPicture<Name extends string>(name: Name, value: unknown) {
  const picture = cleanPicture(value);
  return (picture ? { [name]: picture } : {}) as Partial<
    Record<Name, NonNullable<typeof picture>>
  >;
}

function titledText(item: unknown): TitledText[] {
  if (!isRecord(item)) return [];
  return [{ title: words(item['title']), text: words(item['text']) }];
}

/** Every row gets as many cells as the longest, or columns wouldn't line up. */
function evenRows(rows: unknown): readonly (readonly string[])[] {
  const cells = list(rows).map((row) =>
    list(row).slice(0, MOST_COLUMNS).map(words),
  );
  const width = Math.max(0, ...cells.map(({ length }) => length));
  return cells.map((row) =>
    Array.from({ length: width }, (_, column) => row[column] ?? ''),
  );
}
