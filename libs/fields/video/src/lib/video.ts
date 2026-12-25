import {
  partsOf,
  aboveZero,
  readUrl,
  textIn,
} from '@marketplace/fields/shared';

export interface VideoValue {
  readonly url: string;
  /** What it shows. */
  readonly title: string;
  /** The address of the picture that is there before it plays. */
  readonly poster?: string;
  readonly seconds?: number;
  /**
   * What somebody chose and nobody uploaded yet. Whoever saves the form uploads
   * it and puts the address of the result into `url`.
   */
  readonly file?: File;
}

/** An address alone is enough. Without a title, the one of the attribute is used. */
export function readVideo(value: unknown): VideoValue | undefined {
  const parts = partsOf(typeof value === 'string' ? { url: value } : value);
  const chosen = parts['file'] instanceof File ? parts['file'] : undefined;
  const url = readUrl(parts['url']);
  if (!url && !chosen) return undefined;
  const poster = readUrl(parts['poster']);
  const seconds = aboveZero(parts['seconds']);
  return {
    url: url ?? '',
    title: textIn(parts['title']) ?? '',
    ...(poster ? { poster } : {}),
    ...(seconds ? { seconds } : {}),
    ...(chosen ? { file: chosen } : {}),
  };
}
