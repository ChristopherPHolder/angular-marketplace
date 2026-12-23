import type { Seller, SellerDraft } from '@marketplace/entities/seller/model';

/** As many as stand next to each other on a computer. */
export const MOST_IN_WINDOW = 4;
/** Two sentences. Less says nothing about anybody. */
const ENOUGH_WORDS = 60;

/** What a seller can say about the shop. The rest is counted, or up to the market. */
export type ShopfrontAnswers = Pick<
  Seller,
  'name' | 'city' | 'about' | 'specialties' | 'logo' | 'cover'
> & { readonly featuredIds: readonly string[] };

export type ShopfrontPart = keyof ShopfrontAnswers;

/** Something buyers miss, and how to put it right. In English. */
export interface ShopfrontGap {
  readonly part: ShopfrontPart;
  readonly label: string;
}

const PARTS: readonly (ShopfrontGap & {
  readonly isThere: (answers: ShopfrontAnswers) => boolean;
})[] = [
  {
    part: 'logo',
    label: 'Add a logo or a photo of yourself',
    isThere: ({ logo }) => Boolean(logo),
  },
  {
    part: 'cover',
    label: 'Add a wide picture for the top',
    isThere: ({ cover }) => Boolean(cover),
  },
  {
    part: 'about',
    label: 'Say in two sentences who you are',
    isThere: ({ about = '' }) => about.trim().length >= ENOUGH_WORDS,
  },
  {
    part: 'specialties',
    label: 'Say what you are good at',
    isThere: ({ specialties }) => specialties.length > 0,
  },
  {
    part: 'featuredIds',
    label: 'Put your best things in the window',
    isThere: ({ featuredIds }) => featuredIds.length > 0,
  },
];

export function shopfrontAnswers({
  name,
  city,
  about,
  specialties,
  logo,
  cover,
  featuredIds = [],
}: Seller): ShopfrontAnswers {
  return { name, city, about, specialties, logo, cover, featuredIds };
}

/** What buyers miss, the most important first. */
export function shopfrontGaps(
  answers: ShopfrontAnswers,
): readonly ShopfrontGap[] {
  return PARTS.filter(({ isThere }) => !isThere(answers)).map(
    ({ part, label }) => ({ part, label }),
  );
}

/** From 0 to 1. */
export function shopfrontShare(answers: ShopfrontAnswers): number {
  return 1 - shopfrontGaps(answers).length / PARTS.length;
}

/** Only what is different now, so nothing somebody else changed gets lost. */
export function shopfrontChanges(
  before: ShopfrontAnswers,
  after: ShopfrontAnswers,
): Partial<SellerDraft> {
  return Object.fromEntries(
    Object.entries(after).filter(
      ([part, value]) =>
        JSON.stringify(value) !== JSON.stringify(before[part as ShopfrontPart]),
    ),
  );
}
