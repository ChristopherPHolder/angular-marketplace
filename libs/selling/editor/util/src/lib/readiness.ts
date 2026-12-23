import { hasValue } from '@marketplace/core/catalog/util';
import type { ListingType } from '@marketplace/core/configuration/util';
import type { EditorValues } from './editor-values';

/** The part of the editor a hint leads to. */
export type EditorPart =
  | 'kind'
  | 'photos'
  | 'words'
  | 'details'
  | 'price'
  | 'place';

export interface ReadinessHint {
  readonly part: EditorPart;
  /** In English, for the `text` pipe. */
  readonly text: string;
  readonly values?: Readonly<Record<string, number>>;
  /** Without it, nobody can see the listing. Everything else only helps. */
  readonly isNeeded: boolean;
}

export interface Readiness {
  /** From 0 to 100. */
  readonly score: number;
  readonly hints: readonly ReadinessHint[];
  /** Whether it can be shown to people. */
  readonly canPublish: boolean;
}

interface Check extends ReadinessHint {
  readonly weight: number;
  readonly isMet: boolean;
}

const ENOUGH_PHOTOS = 5;
const ENOUGH_TITLE = 15;
const ENOUGH_WORDS = 40;

const countWords = (text: string) =>
  text.trim().split(/\s+/).filter(Boolean).length;

/** How good a listing is, and what would make it better, the most useful first. */
export function readinessOf(
  values: EditorValues,
  type: ListingType | undefined,
): Readiness {
  const asked = type?.attributes ?? [];
  const missing = asked.filter(
    ({ name, required }) => required && !hasValue(values.attributes[name]),
  );
  const answered = asked.filter(({ name }) =>
    hasValue(values.attributes[name]),
  );
  const words = countWords(values.description);

  const checks: readonly Check[] = [
    {
      part: 'kind',
      text: 'Say what it is',
      isNeeded: true,
      weight: 10,
      isMet: !!type && !!values.categoryId,
    },
    {
      part: 'photos',
      text: 'Add a photo',
      isNeeded: true,
      weight: 15,
      isMet: values.pictures.length > 0,
    },
    {
      part: 'words',
      text: 'Give it a name',
      isNeeded: true,
      weight: 10,
      isMet: values.title.trim().length > 0,
    },
    {
      part: 'details',
      text: 'Answer {count} more questions people ask first',
      values: { count: missing.length },
      isNeeded: true,
      weight: 15,
      isMet: !!type && missing.length === 0,
    },
    {
      part: 'price',
      text: 'Set a price',
      isNeeded: true,
      weight: 10,
      isMet: (values.amount ?? 0) > 0 || values.saleMode === 'contact',
    },
    {
      part: 'place',
      text: 'Say where it is',
      isNeeded: true,
      weight: 5,
      isMet: !!values.location?.city,
    },
    {
      part: 'photos',
      text: 'With {count} photos, people see enough to decide',
      values: { count: ENOUGH_PHOTOS },
      isNeeded: false,
      weight: 15,
      isMet: values.pictures.length >= ENOUGH_PHOTOS,
    },
    {
      part: 'photos',
      text: 'Say what each photo shows, for people who can’t see it',
      isNeeded: false,
      weight: 5,
      isMet: values.pictures.every(({ alt }) => alt.trim()),
    },
    {
      part: 'words',
      text: 'A longer name is found more often: brand, model, size',
      isNeeded: false,
      weight: 5,
      isMet: values.title.trim().length >= ENOUGH_TITLE,
    },
    {
      part: 'words',
      text: 'Tell its story in {count} words or more',
      values: { count: ENOUGH_WORDS },
      isNeeded: false,
      weight: 5,
      isMet: words >= ENOUGH_WORDS,
    },
    {
      part: 'details',
      text: 'People filter by these questions. You answered {done} of {count}',
      values: { done: answered.length, count: asked.length },
      isNeeded: false,
      weight: 5,
      isMet: !!type && answered.length >= asked.length * 0.8,
    },
  ];

  const open = checks.filter(({ isMet }) => !isMet);
  const all = checks.reduce((sum, { weight }) => sum + weight, 0);
  const lost = open.reduce((sum, { weight }) => sum + weight, 0);
  return {
    score: Math.round(((all - lost) / all) * 100),
    hints: open
      .toSorted(
        (one, other) =>
          Number(other.isNeeded) - Number(one.isNeeded) ||
          other.weight - one.weight,
      )
      .map(({ part, text, values, isNeeded }) => ({
        part,
        text,
        values,
        isNeeded,
      })),
    canPublish: open.every(({ isNeeded }) => !isNeeded),
  };
}
