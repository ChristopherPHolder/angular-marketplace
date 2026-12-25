import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber } from '@marketplace/sources/made-up/stand-in';
import { Image, toImage, toMillis } from './formats';

/** A file they store. */
export interface Asset {
  readonly id: string;
  readonly status: string;
  readonly filename: string;
  readonly resource_type: string;
  readonly preview: Image | null;
  readonly original: Image | null;
  readonly secure_url: string;
  readonly alt_text: string | null;
  readonly credit_line: string | null;
  readonly folder: string;
  readonly tags: readonly string[];
  readonly bytes: number;
  readonly duration: number | null;
  readonly clip_start: number | null;
  readonly clip_end: number | null;
  readonly uploader_ref: string;
  readonly uploader_name: string;
  readonly created_ms: number;
}

/** What can be said about one. The rest is up to them. */
export type AssetInput = Omit<
  Asset,
  'id' | 'secure_url' | 'duration' | 'uploader_name' | 'created_ms'
>;

/** What is there on the first day. */
export function firstAssets({ world, chance, at }: Book): readonly Asset[] {
  return world.listings.slice(0, 120).map((listing, index) => {
    const ownerId =
      world.sellers.find(({ id }) => id === listing.sellerId)?.userId ??
      'demo:2';
    return {
      id: `as_${index + 1}`,
      status: chance.weighted({ active: 9, pending: 1, hidden: 1 }),
      filename: `${listing.type}-${ownNumber(listing.id)}.svg`,
      resource_type: chance.weighted({ image: 1 }),
      preview: toImage(listing.pictures[0]),
      original: null,
      secure_url: listing.pictures[0].src,
      alt_text: listing.title,
      credit_line: chance.happens(0.6)
        ? chance.pick(['Studio Fennel', 'Milo Brandt'])
        : null,
      folder: 'Products',
      tags: chance.some(['front', 'detail', 'outdoor', 'team'], 2),
      bytes: listing.pictures[0].src.length,
      duration: null,
      clip_start: chance.happens(0.6) ? chance.between(1, 9) : null,
      clip_end: chance.happens(0.6) ? chance.between(1, 9) : null,
      uploader_ref: ownerId,
      uploader_name: world.nameOf('user', ownerId) ?? '',
      created_ms: toMillis(at(-chance.mostlyLow(0, 400))),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newAsset(
  input: AssetInput,
  id: string,
  { world, at }: Book,
): Asset {
  return {
    secure_url: input.preview?.url ?? '',
    duration: null,
    uploader_name:
      world.nameOf('user', input.uploader_ref) ?? input.uploader_ref,
    created_ms: toMillis(at(0)),
    ...input,
    id,
  };
}
