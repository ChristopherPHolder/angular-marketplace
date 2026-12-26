import {
  partsOf,
  aboveZero,
  readUrl,
  textIn,
} from '@marketplace/fields/shared';

export interface ImageValue {
  readonly url: string;
  /** What is on it, for people who don't see it. */
  readonly alt: string;
  /** In pixels. Together they keep its place free while it loads. */
  readonly width?: number;
  readonly height?: number;
  /**
   * What somebody chose and nobody uploaded yet. Whoever saves the form uploads
   * it and puts the address of the result into `url`.
   */
  readonly file?: File;
}

/** An address alone is enough, but then nobody knows what is on it. */
export function readImage(value: unknown): ImageValue | undefined {
  const parts = partsOf(typeof value === 'string' ? { url: value } : value);
  const chosen = parts['file'] instanceof File ? parts['file'] : undefined;
  const url = readUrl(parts['url']);
  if (!url && !chosen) return undefined;
  const width = aboveZero(parts['width']);
  const height = aboveZero(parts['height']);
  return {
    url: url ?? '',
    alt: textIn(parts['alt']) ?? '',
    ...(width && height ? { width, height } : {}),
    ...(chosen ? { file: chosen } : {}),
  };
}

export function ratioOf({ width, height }: ImageValue): string | undefined {
  return width && height ? `${width} / ${height}` : undefined;
}
