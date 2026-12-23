import type { MediaAsset } from './media-asset';
import {
  MEDIA_ASSET_KIND_OPTIONS,
  MEDIA_ASSET_STATUSES,
} from './media-asset-options';
import {
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<MediaAsset>(
  {
    id: text,
    status: oneOf(MEDIA_ASSET_STATUSES),
    name: text,
    kind: oneOf(MEDIA_ASSET_KIND_OPTIONS),
    address: text,
    folder: text,
    tags: listOf(text),
    bytes: number,
    ownerId: text,
    ownerName: text,
    uploadedAt: moment,
  },
  {
    picture: picture,
    original: picture,
    alt: text,
    credit: text,
    seconds: number,
    clipStart: number,
    clipEnd: number,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readMediaAsset(value: unknown): MediaAsset | undefined {
  return read(value);
}
