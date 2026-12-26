import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber } from '@marketplace/sources/made-up/stand-in';
import { toAddress, toPiped, toDigits, toDotted } from './formats';

/** A picture a dealer took. */
export interface PhotoRow {
  readonly id: string;
  readonly STATUS: string;
  readonly NAME: string;
  readonly FILE_TYPE: string;
  readonly PREVIEW: string | null;
  readonly ORIGINAL: string | null;
  readonly URL: string;
  readonly CAPTION: string | null;
  readonly TAKEN_BY: string | null;
  readonly FOLDER: string;
  readonly TAGS: string;
  readonly FILE_SIZE: string;
  readonly LENGTH: string | null;
  readonly CLIP_START: string | null;
  readonly CLIP_END: string | null;
  readonly DEALER_CONTACT_NO: string;
  readonly DEALER_CONTACT: string;
  readonly TAKEN_ON: string;
}

/** What is there on the first day. */
export function firstPhotos({ world, chance, at }: Book): readonly PhotoRow[] {
  return world.listings.slice(0, 90).map((listing, index) => {
    const ownerId =
      world.sellers.find(({ id }) => id === listing.sellerId)?.userId ??
      'demo:2';
    return {
      id: String(index + 1),
      STATUS: chance.weighted({ READY: 1 }),
      NAME: `stock-${ownNumber(listing.id)}.svg`,
      FILE_TYPE: chance.weighted({ IMAGE: 1 }),
      PREVIEW: toAddress(listing.pictures[0]),
      ORIGINAL: null,
      URL: listing.pictures[0].src,
      CAPTION: listing.title,
      TAKEN_BY: chance.happens(0.6)
        ? chance.pick(['Studio Fennel', 'Milo Brandt'])
        : null,
      FOLDER: 'Stock',
      TAGS: toPiped(chance.some(['front', 'detail', 'outdoor', 'team'], 2)),
      FILE_SIZE: toDigits(listing.pictures[0].src.length),
      LENGTH: null,
      CLIP_START: chance.happens(0.6) ? toDigits(chance.between(1, 9)) : null,
      CLIP_END: chance.happens(0.6) ? toDigits(chance.between(1, 9)) : null,
      DEALER_CONTACT_NO: ownerId,
      DEALER_CONTACT: world.nameOf('user', ownerId) ?? '',
      TAKEN_ON: toDotted(at(-chance.mostlyLow(0, 400))),
    };
  });
}
