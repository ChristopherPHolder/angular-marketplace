import {
  AddressParams,
  InAddress,
  pageKey,
  pageList,
} from '@marketplace/core/page-state/util';
import type { Money } from '@marketplace/toolkit/money';
import type { ListingDraft } from './listing';

/** By the name of the option: `{ Size: '42', Colour: 'Black' }`, as the listing calls them. */
export type ChosenVariant = Readonly<Record<string, string>>;

/** A stay, a day or one session. */
export interface ChosenTime {
  /** A day or a moment: `2026-05-04` or `2026-05-04T19:30`. */
  readonly from: string;
  readonly to?: string;
  /** Of something with fixed times, such as a course or a showing. */
  readonly sessionId?: string;
}

export interface ChosenPlace {
  /** With where it is: `stalls/F/12`. */
  readonly id: string;
  readonly label: string;
  readonly zone?: string;
}

export interface ChosenPart {
  readonly id: string;
  readonly quantity: number;
  /** Missing when it came with a link. Whoever offers the parts knows it. */
  readonly name?: string;
}

/** Something the price is made of, only to show it. Our server works it out again. */
export interface PricePart {
  /** In English, such as `Engraving`. Goes through the `text` pipe. */
  readonly label: string;
  readonly amount: Money;
  readonly per: 'once' | 'piece' | 'night' | 'person';
}

/** Names of options are the seller's own, so they can't get in the way of others. */
const OPTION = 'v.';
const MOST = 999;

const variantInAddress: InAddress<ChosenVariant> = {
  write: (chosen) =>
    Object.fromEntries(
      Object.entries(chosen).map(([name, value]) => [OPTION + name, value]),
    ),
  read: (params) => {
    const chosen = Object.entries(params)
      .filter(([name, value]) => name.startsWith(OPTION) && value)
      .map(([name, value]) => [name.slice(OPTION.length), value]);
    return chosen.length ? Object.fromEntries(chosen) : undefined;
  },
};

const quantityInAddress: InAddress<number> = {
  write: (quantity) => ({ quantity: String(quantity) }),
  read: ({ quantity }) => quantityIn(quantity),
};

const timeInAddress: InAddress<ChosenTime> = {
  write: ({ from, to, sessionId }) => ({
    from,
    ...(to && { to }),
    ...(sessionId && { session: sessionId }),
  }),
  read: ({ from, to, session }: AddressParams) => {
    if (!isMoment(from)) return undefined;
    return {
      from,
      ...(isMoment(to) && to >= from && { to }),
      ...(session && { sessionId: session }),
    };
  },
};

const partsInAddress: InAddress<readonly ChosenPart[]> = {
  write: (parts) => ({
    parts: parts
      .map(({ id, quantity }) => `${encodeURIComponent(id)}*${quantity}`)
      .join(),
  }),
  read: ({ parts = '' }) => {
    const read = parts.split(',').flatMap((part): ChosenPart[] => {
      const [, written, count] = /^([^*]+)\*(\d+)$/.exec(part) ?? [];
      const quantity = quantityIn(count);
      const id = written && decoded(written);
      return id && quantity ? [{ id, quantity }] : [];
    });
    return read.length ? read : undefined;
  },
};

/** What somebody chose on the page of a listing, for every widget there. */
export const CHOSEN_VARIANT = pageKey<ChosenVariant>('variant', {
  address: variantInAddress,
});
export const CHOSEN_QUANTITY = pageKey<number>('quantity', {
  address: quantityInAddress,
});
export const CHOSEN_TIME = pageKey<ChosenTime>('time', {
  address: timeInAddress,
});
/** Not in the address: they are held for one person, and not for long. */
export const CHOSEN_PLACES = pageKey<readonly ChosenPlace[]>('places');
export const CHOSEN_PARTS = pageKey<readonly ChosenPart[]>('parts', {
  address: partsInAddress,
});
/** What somebody wants written on it. Not in the address, it can be personal. */
export const CHOSEN_TEXTS =
  pageKey<Readonly<Record<string, string>>>('chosen-texts');

/** What a seller fills in right now, so that others can say what it costs to sell, or what similar ones went for. */
export const LISTING_DRAFT = pageKey<ListingDraft>('listing-draft');

/** Everything that comes on top of the price, or off it. */
export const PRICE_PARTS = pageList<PricePart>('price-parts');

function quantityIn(text: string | undefined): number | undefined {
  const quantity = Number(text);
  return Number.isInteger(quantity) && quantity > 0 && quantity <= MOST
    ? quantity
    : undefined;
}

function isMoment(text: string | undefined): text is string {
  return (
    /^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2})?)?$/.test(text ?? '') &&
    !Number.isNaN(Date.parse(text ?? ''))
  );
}

/** Half of a `%20` can't be read. */
function decoded(text: string): string | undefined {
  try {
    return decodeURIComponent(text);
  } catch {
    return undefined;
  }
}
