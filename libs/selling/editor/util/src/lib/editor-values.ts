import type { AttributeValues } from '@marketplace/core/catalog/util';
import type { Picture } from '@marketplace/core/media/util';
import type {
  Listing,
  ListingDraft,
  ListingLocation,
  ListingPer,
  ListingSaleMode,
} from '@marketplace/entities/listing/model';

/** What a seller has filled in so far. Nearly everything can still be missing. */
export interface EditorValues {
  readonly type: string;
  readonly categoryId: string;
  readonly title: string;
  readonly description: string;
  readonly attributes: AttributeValues;
  readonly pictures: readonly Picture[];
  readonly videoAddress: string;
  readonly amount: number | null;
  /** Empty until somebody picks one: then it is the currency of the market. */
  readonly currency: string;
  readonly per: ListingPer;
  readonly saleMode: ListingSaleMode;
  readonly quantity: number | null;
  readonly endsAt: string;
  readonly location?: ListingLocation;
}

export const EMPTY_EDITOR: EditorValues = {
  type: '',
  categoryId: '',
  title: '',
  description: '',
  attributes: {},
  pictures: [],
  videoAddress: '',
  amount: null,
  currency: '',
  per: 'once',
  saleMode: 'fixed-price',
  quantity: 1,
  endsAt: '',
};

export function editorValuesOf(listing: Listing): EditorValues {
  return {
    type: listing.type,
    categoryId: listing.categoryId,
    title: listing.title,
    description: listing.description ?? '',
    attributes: listing.attributes,
    pictures: listing.pictures,
    videoAddress: listing.videoAddress ?? '',
    amount: listing.price.amount,
    currency: listing.price.currency,
    per: listing.per,
    saleMode: listing.saleMode,
    quantity: listing.quantity,
    endsAt: listing.endsAt?.slice(0, 10) ?? '',
    location: listing.location,
  };
}

/** What this browser kept, maybe written by an older version. */
export function readEditorValues(stored: unknown): EditorValues {
  return typeof stored === 'object' && stored !== null
    ? { ...EMPTY_EDITOR, ...stored }
    : EMPTY_EDITOR;
}

export function isEmptyEditor({
  type,
  title,
  pictures,
}: EditorValues): boolean {
  return !type && !title.trim() && !pictures.length;
}

/** Everywhere and nowhere: a listing without a place still has to have one. */
const NOWHERE: ListingLocation = {
  city: '',
  country: '',
  coordinates: { latitude: 0, longitude: 0 },
};

/** The way it is sent. What nobody said yet goes with what is most likely. */
export function toListingDraft(
  values: EditorValues,
  {
    sellerId,
    currency,
  }: { readonly sellerId: string; readonly currency: string },
): ListingDraft {
  const isAuction = values.saleMode === 'auction';
  return {
    type: values.type,
    categoryId: values.categoryId,
    title: values.title.trim(),
    description: values.description.trim() || undefined,
    attributes: values.attributes,
    pictures: values.pictures,
    videoAddress: values.videoAddress.trim() || undefined,
    price: {
      amount: values.amount ?? 0,
      currency: values.currency || currency,
    },
    per: values.per,
    saleMode: values.saleMode,
    quantity: values.quantity ?? 1,
    endsAt:
      isAuction && values.endsAt ? `${values.endsAt}T20:00:00.000Z` : undefined,
    location: values.location ?? NOWHERE,
    sellerId,
  };
}

/** Only what differs, so that nobody overwrites what somebody else changed. */
export function changesBetween(
  before: EditorValues,
  after: EditorValues,
): readonly (keyof EditorValues)[] {
  const names = Object.keys(EMPTY_EDITOR) as (keyof EditorValues)[];
  return [...names, 'location' as const].filter(
    (name) => JSON.stringify(before[name]) !== JSON.stringify(after[name]),
  );
}

export function changedPart(
  before: EditorValues,
  after: EditorValues,
  owner: { readonly sellerId: string; readonly currency: string },
): Partial<ListingDraft> {
  const draft = toListingDraft(after, owner);
  const fields = changesBetween(before, after).map((name) =>
    name === 'amount' || name === 'currency' ? 'price' : name,
  );
  return Object.fromEntries(
    fields.map((name) => [name, draft[name] ?? null]),
  ) as Partial<ListingDraft>;
}
