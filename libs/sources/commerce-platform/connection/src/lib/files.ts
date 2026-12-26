import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber, numberIn } from '@marketplace/sources/made-up/stand-in';
import { Image, toImage } from './formats';

/** A picture in the shop’s library. */
export interface ShopFile {
  readonly id: string;
  readonly status: string;
  readonly filename: string;
  readonly content_type: string;
  readonly preview: Image | null;
  readonly original: Image | null;
  readonly url: string;
  readonly alt: string | null;
  readonly credit: string | null;
  readonly folder: string;
  readonly tags: readonly string[];
  readonly size: number;
  readonly seconds: number | null;
  readonly clip_start: number | null;
  readonly clip_end: number | null;
  readonly uploaded_by: string;
  readonly uploaded_by_name: string;
  readonly created_at: string;
}

/** What can be said about one. The rest is up to them. */
export type ShopFileInput = Omit<
  ShopFile,
  'id' | 'url' | 'seconds' | 'uploaded_by_name' | 'created_at'
>;

/** What is there on the first day. */
export function firstFiles({ world, chance, at }: Book): readonly ShopFile[] {
  return world.listings.slice(0, 80).map((listing, index) => {
    const ownerId = 'demo:3';
    return {
      id: `file_${index + 1}`,
      status: chance.weighted({ READY: 9, PROCESSING: 1 }),
      filename: `product-${index + 1}.svg`,
      content_type: chance.weighted({ IMAGE: 1 }),
      preview: toImage(listing.pictures[0]),
      original: null,
      url: listing.pictures[0].src,
      alt: listing.title,
      credit: chance.happens(0.6)
        ? chance.pick(['Studio Fennel', 'Milo Brandt'])
        : null,
      folder: chance.pick(['Products', 'Guides', 'Banners']),
      tags: chance.some(['front', 'detail', 'outdoor', 'team'], 2),
      size: listing.pictures[0].src.length,
      seconds: null,
      clip_start: chance.happens(0.6) ? chance.between(1, 9) : null,
      clip_end: chance.happens(0.6) ? chance.between(1, 9) : null,
      uploaded_by: `cus_${ownNumber(ownerId)}`,
      uploaded_by_name: world.nameOf('user', ownerId) ?? '',
      created_at: at(-chance.mostlyLow(0, 400)),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newShopFile(
  input: ShopFileInput,
  id: string,
  { world, at }: Book,
): ShopFile {
  return {
    url: '',
    seconds: null,
    uploaded_by_name:
      world.nameOf('user', `demo:${numberIn(input.uploaded_by)}`) ??
      input.uploaded_by,
    created_at: at(0),
    ...input,
    id,
  };
}
