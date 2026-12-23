import type { Picture } from '@marketplace/core/media/util';
import type { MediaAssetKind, MediaAssetStatus } from './media-asset-options';

/** One file, whichever source it comes from. */
export interface MediaAsset {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: MediaAssetStatus;
  readonly name: string;
  readonly kind: MediaAssetKind;
  readonly picture?: Picture;
  readonly original?: Picture;
  readonly address: string;
  readonly alt?: string;
  readonly credit?: string;
  readonly folder: string;
  readonly tags: readonly string[];
  /** In bytes. */
  readonly bytes: number;
  /** In seconds. */
  readonly seconds?: number;
  /** In seconds. */
  readonly clipStart?: number;
  /** In seconds. */
  readonly clipEnd?: number;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly uploadedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type MediaAssetDraft = Omit<
  MediaAsset,
  'id' | 'address' | 'seconds' | 'ownerName' | 'uploadedAt' | 'status'
> & {
  /** Without it, a new one starts as `processing`. */
  readonly status?: MediaAssetStatus;
};
