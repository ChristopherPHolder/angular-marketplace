import { ourWord } from '@marketplace/core/sources/util';
import {
  Asset,
  AssetInput,
  fromOwnId,
  fromImage,
  toImage,
  fromMillis,
} from '@marketplace/sources/media-host/connection';
import type {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<MediaAsset['status'], string>> = {
  processing: 'pending',
  ready: 'active',
  rejected: 'blocked',
  archived: 'hidden',
};
const KIND_WORDS: Readonly<Record<MediaAsset['kind'], string>> = {
  image: 'image',
  video: 'video',
  document: 'raw',
  audio: 'sound',
  model: '3d',
};

/** A file they store. As a file of ours. */
export function toMediaAsset(asset: Asset): MediaAsset {
  return {
    id: fromOwnId(asset.id),
    status: ourWord(STATUS_WORDS, asset.status, 'processing'),
    name: asset.filename,
    kind: ourWord(KIND_WORDS, asset.resource_type, 'image'),
    picture: asset.preview === null ? undefined : fromImage(asset.preview),
    original: asset.original === null ? undefined : fromImage(asset.original),
    address: asset.secure_url,
    alt: asset.alt_text ?? undefined,
    credit: asset.credit_line ?? undefined,
    folder: asset.folder,
    tags: asset.tags,
    bytes: asset.bytes,
    seconds: asset.duration ?? undefined,
    clipStart: asset.clip_start ?? undefined,
    clipEnd: asset.clip_end ?? undefined,
    ownerId: asset.uploader_ref,
    ownerName: asset.uploader_name,
    uploadedAt: fromMillis(asset.created_ms),
  };
}

export function fromMediaAsset(mediaAsset: MediaAssetDraft): AssetInput {
  return {
    status: STATUS_WORDS[mediaAsset.status ?? 'processing'],
    filename: mediaAsset.name,
    resource_type: KIND_WORDS[mediaAsset.kind],
    preview:
      mediaAsset.picture === undefined ? null : toImage(mediaAsset.picture),
    original:
      mediaAsset.original === undefined ? null : toImage(mediaAsset.original),
    alt_text: mediaAsset.alt ?? null,
    credit_line: mediaAsset.credit ?? null,
    folder: mediaAsset.folder,
    tags: mediaAsset.tags,
    bytes: mediaAsset.bytes,
    clip_start: mediaAsset.clipStart ?? null,
    clip_end: mediaAsset.clipEnd ?? null,
    uploader_ref: mediaAsset.ownerId,
  };
}
