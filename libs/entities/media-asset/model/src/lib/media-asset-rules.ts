import type { MediaAsset } from './media-asset';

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
