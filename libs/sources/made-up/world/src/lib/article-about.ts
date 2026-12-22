import { ContentBlock, fromPlainText } from '@marketplace/core/editor/util';
import type { Picture } from '@marketplace/core/media/util';
import { ARTICLE_WORDS, ArticleWords } from './article-words';
import { draw } from './artwork';
import type { Goods } from './goods';
import type { MadeUpGuide } from './guide-about';
import type { Language } from './languages';
import { CITIES } from './made-up-names';
import { severalOf } from './plurals';
import { Said, say } from './say';

/** What editors write about their own shop, in one language. */
export interface MadeUpArticle {
  readonly kind: ArticleWords['kind'];
  readonly title: string;
  readonly summary: string;
  readonly topic: string;
  readonly picture: Picture;
  readonly body: readonly ContentBlock[];
  readonly customerName?: string;
  readonly figures: readonly {
    readonly value: string;
    readonly label: string;
  }[];
}

interface About {
  /** What the market is called. */
  readonly name: string;
  readonly goods: Goods;
  /** What the market calls this kind of listing. */
  readonly label: string;
  readonly language: Language;
}

export const MADE_UP_ARTICLES = ARTICLE_WORDS.length;

/** The same number is the same article in every language, so one is the translation of the other. */
export function articleAbout(
  { name, goods, label, language }: About,
  number: number,
): MadeUpArticle {
  const words = ARTICLE_WORDS[number % ARTICLE_WORDS.length];
  const round = Math.floor(number / ARTICLE_WORDS.length);
  const city = CITIES[(number * 5 + round) % CITIES.length].name;
  const tell = (said: Said) =>
    say(said, language, {
      name,
      city,
      what: severalOf(goods, label, language),
    });
  const title = tell(words.title);
  const figures = (words.figures ?? []).map(([value, said]) => ({
    value,
    label: tell(said),
  }));
  return {
    kind: words.kind,
    title,
    summary: tell(words.summary),
    topic: tell(words.topic),
    picture: draw({
      motif: words.motif,
      hue: (number * 47 + 12) % 360,
      alt: title,
    }),
    body: numbered(
      words.parts.flatMap(([heading, text], index) =>
        partOf(words.kind, tell(heading), tell(text), index),
      ),
    ),
    customerName: words.customer,
    figures,
  };
}

/** What a guide says, as blocks: its sections with a picture between them. */
export function guideBlocks(
  { title, kind, sections }: MadeUpGuide,
  picture: Picture,
): readonly ContentBlock[] {
  const [first, ...others] = sections;
  if (!first) return [];
  if (kind === 'checklist') {
    return numbered([
      {
        kind: 'steps',
        items: sections.map(({ heading, text }) => ({ title: heading, text })),
      },
    ]);
  }
  return numbered([
    ...textWith(first.heading, first.text),
    {
      kind: 'picture',
      picture: { ...picture, alt: title },
      caption: '',
      width: 'wide',
    },
    ...others.flatMap(({ heading, text }) => textWith(heading, text)),
  ]);
}

type Unnamed = ContentBlock extends infer Block
  ? Block extends ContentBlock
    ? Omit<Block, 'id'>
    : never
  : never;

const textWith = (title: string, text: string): readonly Unnamed[] => [
  { kind: 'heading', title, level: 2 },
  { kind: 'text', text: fromPlainText(text) },
];

function partOf(
  kind: ArticleWords['kind'],
  title: string,
  text: string,
  index: number,
): readonly Unnamed[] {
  if (kind === 'story' && /^[“„«]/.test(text)) {
    return [
      { kind: 'heading', title, level: 2 },
      { kind: 'quote', quote: text.replace(/[“”„«»]/g, ''), by: '' },
    ];
  }
  if (kind === 'help' && index > 0)
    return [{ kind: 'notice', tone: 'info', title, text }];
  return textWith(title, text);
}

const numbered = (blocks: readonly Unnamed[]) =>
  blocks.map(
    (block, index) => ({ ...block, id: `b${index + 1}` }) as ContentBlock,
  );
