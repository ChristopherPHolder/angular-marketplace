import type { TextValues } from '@marketplace/core/localization/util';
import { Listing } from '@marketplace/entities/listing/model';
import { Span, findContacts, findWord } from './find-words';
import type { HouseRules } from './house-rules';
import type { RejectionReasonName } from './reasons';

export type HintedField = 'title' | 'description' | 'pictures' | 'price';

/** Something worth a look. It never decides: that is up to people. */
export interface PolicyHint {
  readonly id: string;
  readonly field: HintedField;
  /** Goes against a rule. The others are only unusual. */
  readonly isSerious: boolean;
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly values?: TextValues;
  /** Where in the text. */
  readonly span?: Span;
  /** What to say when it is one. */
  readonly reason: RejectionReasonName;
}

/** What hints need to know. Everything else about a listing doesn't matter. */
export type Hinted = Pick<
  Listing,
  'title' | 'description' | 'pictures' | 'price' | 'per'
>;

/** With fewer, one odd price would decide what is usual. */
const ENOUGH_PRICES = 4;
const MOSTLY = 0.7;
const LONG_ENOUGH_TO_SHOUT = 10;

/**
 * What the rules say about a listing, the serious ones first.
 *
 * @param others live listings of the same kind, to know what is usual
 */
export function hintsFor(
  listing: Hinted,
  rules: HouseRules,
  others: readonly Pick<Listing, 'price' | 'per'>[] = [],
): readonly PolicyHint[] {
  const texts = (['title', 'description'] as const).flatMap((field) =>
    textHints(field, listing[field] ?? '', rules),
  );
  return [
    ...texts,
    ...missing(listing, rules),
    ...oddPrice(listing, rules, others),
  ].toSorted((a, b) => Number(b.isSerious) - Number(a.isSerious));
}

function textHints(
  field: 'title' | 'description',
  text: string,
  { words, noContact }: HouseRules,
): readonly PolicyHint[] {
  const found = words.flatMap((watched) =>
    findWord(text, watched).map(
      (span): PolicyHint => ({
        id: `${field}:word:${span.start}`,
        field,
        isSerious: watched.isForbidden,
        label: watched.note ? '“{word}”: {note}' : '“{word}”',
        values: {
          word: text.slice(span.start, span.end),
          note: watched.note ?? '',
        },
        span,
        reason: watched.isForbidden ? 'not-allowed' : 'description',
      }),
    ),
  );
  const contacts = (noContact ? findContacts(text) : []).map(
    (span): PolicyHint => ({
      id: `${field}:contact:${span.start}`,
      field,
      isSerious: true,
      label: 'Leads people away: {contact}',
      values: { contact: text.slice(span.start, span.end) },
      span,
      reason: 'contact',
    }),
  );
  const shouts: readonly PolicyHint[] = isShouting(text)
    ? [
        {
          id: `${field}:shouting`,
          field,
          isSerious: false,
          label: 'Mostly in capitals',
          reason: 'description',
        },
      ]
    : [];
  return [...found, ...contacts, ...shouts];
}

function isShouting(text: string): boolean {
  const letters = text.replace(/[^\p{Lu}\p{Ll}]/gu, '');
  const capitals = letters.replace(/\p{Ll}/gu, '');
  return (
    letters.length >= LONG_ENOUGH_TO_SHOUT &&
    capitals.length / letters.length >= MOSTLY
  );
}

function missing(
  { pictures, description = '' }: Hinted,
  { fewestPictures, shortestDescription }: HouseRules,
): readonly PolicyHint[] {
  const { length } = description.trim();
  return [
    ...(pictures.length < fewestPictures
      ? [
          {
            id: 'pictures:few',
            field: 'pictures',
            isSerious: true,
            label: 'Only {count} of {fewest} pictures',
            values: { count: pictures.length, fewest: fewestPictures },
            reason: 'pictures',
          } as const,
        ]
      : []),
    ...(length < shortestDescription
      ? [
          {
            id: 'description:short',
            field: 'description',
            isSerious: false,
            label: length ? 'A very short description' : 'No description',
            reason: 'description',
          } as const,
        ]
      : []),
  ];
}

function oddPrice(
  { price, per }: Hinted,
  { tooCheap }: HouseRules,
  others: readonly Pick<Listing, 'price' | 'per'>[],
): readonly PolicyHint[] {
  const usual = usualPrice(
    others.filter(
      (one) => one.per === per && one.price.currency === price.currency,
    ),
  );
  if (!tooCheap || !usual || price.amount * tooCheap > usual) return [];
  return [
    {
      id: 'price:cheap',
      field: 'price',
      isSerious: false,
      label: 'Others cost {times} times as much',
      values: { times: Math.floor(usual / Math.max(price.amount, 1)) },
      reason: 'price',
    },
  ];
}

/** The one in the middle. A few very expensive ones don't change it. */
function usualPrice(
  others: readonly Pick<Listing, 'price'>[],
): number | undefined {
  if (others.length < ENOUGH_PRICES) return undefined;
  const amounts = others
    .map(({ price }) => price.amount)
    .toSorted((a, b) => a - b);
  return amounts[Math.floor(amounts.length / 2)];
}
