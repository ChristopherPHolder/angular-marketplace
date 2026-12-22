import type { MediaAsset } from './media-asset';
import type { MediaAssetStatus } from './media-asset-options';

/** What to call one, in a list or a page title. */
export function mediaAssetTitle(mediaAsset: MediaAsset): string {
  return mediaAsset.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<MediaAssetStatus, readonly MediaAssetStatus[]>> = {
  processing: ['ready', 'rejected'],
  ready: ['archived'],
  rejected: ['archived'],
  archived: ['ready'],
};

const OPEN: readonly MediaAssetStatus[] = ['processing'];

export function nextMediaAssetStatuses({
  status,
}: Pick<MediaAsset, 'status'>): readonly MediaAssetStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canMediaAssetBecome(
  { status }: Pick<MediaAsset, 'status'>,
  next: MediaAssetStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isMediaAssetOpen({
  status,
}: Pick<MediaAsset, 'status'>): boolean {
  return OPEN.includes(status);
}

const UNITS = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const;

/** In the unit people would use, for the `number` pipe. */
export function fileSizeOf({ bytes }: Pick<MediaAsset, 'bytes'>): {
  readonly value: number;
  readonly unit: (typeof UNITS)[number];
} {
  const step = Math.min(
    UNITS.length - 1,
    Math.floor(Math.log10(Math.max(1, bytes)) / 3),
  );
  return {
    value: Math.round((bytes / 1000 ** step) * 10) / 10,
    unit: UNITS[step],
  };
}

/** Where the part of a video or a sound is that people should get. Browsers know this ending. */
export function clippedAddress({
  address,
  clipStart = 0,
  clipEnd,
}: Pick<MediaAsset, 'address' | 'clipStart' | 'clipEnd'>): string {
  if (!clipStart && clipEnd === undefined) return address;
  const [file] = address.split('#');
  return `${file}#t=${clipStart}${clipEnd === undefined ? '' : `,${clipEnd}`}`;
}

/** An image without a description can't be shown to everybody. */
export function isMediaAssetUsable({ status, kind, alt }: MediaAsset): boolean {
  return status === 'ready' && (kind !== 'image' || Boolean(alt?.trim()));
}
