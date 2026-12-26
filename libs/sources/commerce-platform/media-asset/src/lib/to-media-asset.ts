import { ourWord } from '@marketplace/core/sources/util';
import {
  ShopFile,
  ShopFileInput,
  fromOwnId,
  fromImage,
  toImage,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import type {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<MediaAsset['status'], string>> = {
  processing: 'PROCESSING',
  ready: 'READY',
  rejected: 'REJECTED',
  archived: 'ARCHIVED',
};
const KIND_WORDS: Readonly<Record<MediaAsset['kind'], string>> = {
  image: 'IMAGE',
  video: 'VIDEO',
  document: 'DOCUMENT',
  audio: 'AUDIO',
  model: 'MODEL',
};

/** A picture in the shop’s library. As a file of ours. */
export function toMediaAsset(shopFile: ShopFile): MediaAsset {
  return {
    id: fromOwnId(shopFile.id),
    status: ourWord(STATUS_WORDS, shopFile.status, 'processing'),
    name: shopFile.filename,
    kind: ourWord(KIND_WORDS, shopFile.content_type, 'image'),
    picture:
      shopFile.preview === null ? undefined : fromImage(shopFile.preview),
    original:
      shopFile.original === null ? undefined : fromImage(shopFile.original),
    address: shopFile.url,
    alt: shopFile.alt ?? undefined,
    credit: shopFile.credit ?? undefined,
    folder: shopFile.folder,
    tags: shopFile.tags,
    bytes: shopFile.size,
    seconds: shopFile.seconds ?? undefined,
    clipStart: shopFile.clip_start ?? undefined,
    clipEnd: shopFile.clip_end ?? undefined,
    ownerId: fromOwnId(shopFile.uploaded_by),
    ownerName: shopFile.uploaded_by_name,
    uploadedAt: shopFile.created_at,
  };
}

export function fromMediaAsset(mediaAsset: MediaAssetDraft): ShopFileInput {
  return {
    status: STATUS_WORDS[mediaAsset.status ?? 'processing'],
    filename: mediaAsset.name,
    content_type: KIND_WORDS[mediaAsset.kind],
    preview:
      mediaAsset.picture === undefined ? null : toImage(mediaAsset.picture),
    original:
      mediaAsset.original === undefined ? null : toImage(mediaAsset.original),
    alt: mediaAsset.alt ?? null,
    credit: mediaAsset.credit ?? null,
    folder: mediaAsset.folder,
    tags: mediaAsset.tags,
    size: mediaAsset.bytes,
    clip_start: mediaAsset.clipStart ?? null,
    clip_end: mediaAsset.clipEnd ?? null,
    uploaded_by: toOwnId(mediaAsset.ownerId),
  };
}
