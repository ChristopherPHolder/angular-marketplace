import { ourWord } from '@marketplace/core/sources/util';
import {
  PhotoRow,
  fromOwnId,
  fromAddress,
  fromPiped,
  fromDigits,
  fromDotted,
} from '@marketplace/sources/dealer-feed/connection';
import type { MediaAsset } from '@marketplace/entities/media-asset/model';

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

/** A picture a dealer took. As a file of ours. */
export function toMediaAsset(photoRow: PhotoRow): MediaAsset {
  return {
    id: fromOwnId(photoRow.id),
    status: ourWord(STATUS_WORDS, photoRow.STATUS, 'processing'),
    name: photoRow.NAME,
    kind: ourWord(KIND_WORDS, photoRow.FILE_TYPE, 'image'),
    picture:
      photoRow.PREVIEW === null ? undefined : fromAddress(photoRow.PREVIEW),
    original:
      photoRow.ORIGINAL === null ? undefined : fromAddress(photoRow.ORIGINAL),
    address: photoRow.URL,
    alt: photoRow.CAPTION ?? undefined,
    credit: photoRow.TAKEN_BY ?? undefined,
    folder: photoRow.FOLDER,
    tags: fromPiped(photoRow.TAGS),
    bytes: fromDigits(photoRow.FILE_SIZE),
    seconds: photoRow.LENGTH === null ? undefined : fromDigits(photoRow.LENGTH),
    clipStart:
      photoRow.CLIP_START === null
        ? undefined
        : fromDigits(photoRow.CLIP_START),
    clipEnd:
      photoRow.CLIP_END === null ? undefined : fromDigits(photoRow.CLIP_END),
    ownerId: photoRow.DEALER_CONTACT_NO,
    ownerName: photoRow.DEALER_CONTACT,
    uploadedAt: fromDotted(photoRow.TAKEN_ON),
  };
}
