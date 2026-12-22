import type { Book } from './book';

import { optional } from './book';
import { Localized, toLocalized } from './formats';
export interface ArticleSection {
  readonly heading: string;
  readonly body: string;
}

/** Something to read, watch or go to. */
export interface Article {
  readonly id: string;
  readonly status: string;
  readonly headline: Localized;
  readonly teaser: Localized;
  readonly blocks: readonly ArticleSection[];
  readonly heroImage: string | null;
  readonly channel: string;
  readonly contentType: string;
  readonly byline: string;
  readonly readingTime: number;
  readonly eventDate: string | null;
  readonly venue: string | null;
  readonly pageViews: number;
  readonly publishDate: string | null;
}

/** What can be said about one. The rest is up to them. */
export type ArticleInput = Omit<Article, 'id' | 'pageViews' | 'publishDate'>;

const IDEAS = [
  ['{what}: how to choose', 'article', 'Buying'],
  ['Ten questions before you buy: {what}', 'checklist', 'Buying'],
  ['Good pictures for {what}', 'video', 'Selling'],
  ['An evening about {what}', 'event', 'Events'],
] as const;
const BLOCKS = [
  {
    heading: 'Start with what you need',
    text: 'Write down what it has to do, and what would only be nice.',
  },
  {
    heading: 'Look closely',
    text: 'Ask for a picture of the part that wears out first.',
  },
];
/** What is there on the first day. */
export function firstArticles({ world, chance, at }: Book): readonly Article[] {
  return Array.from({ length: 45 }, (_, index) => index).map((_, index) => {
    const { name } = world.categories[index % world.categories.length];
    const [pattern, kind, topic] = IDEAS[index % IDEAS.length];
    const isEvent = kind === 'event';

    return {
      id: `art-${index + 1}`,
      status: chance.weighted({ live: 8, draft: 1, archived: 1 }),
      headline: toLocalized(pattern.replace('{what}', name)),
      teaser: toLocalized(
        'What to look at, what to ask and when to walk away.',
      ),
      blocks: BLOCKS.map((one) => ({ heading: one.heading, body: one.text })),
      heroImage: null,
      channel: topic,
      contentType: kind,
      byline: chance.pick(['Noor Vale', 'The editors']),
      readingTime: chance.between(2, 14),
      eventDate: optional(
        isEvent ? at(chance.between(2, 80)) : undefined,
        (it) => it,
      ),
      venue: optional(isEvent ? 'Eastmere Hall' : undefined, (it) => it),
      pageViews: chance.between(30, 9000),
      publishDate: at(-chance.between(1, 300)),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newArticle(input: ArticleInput, id: string): Article {
  return { pageViews: 0, publishDate: null, ...input, id };
}
