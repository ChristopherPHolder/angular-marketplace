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
  const width = readSize(parts['width']);
  const height = readSize(parts['height']);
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

/** Sources write sizes of zero when they don't know them. */
function readSize(value: unknown): number | undefined {
  const size = finite(value);
  return size !== undefined && size > 0 ? size : undefined;
}

/** On this site or on another one, but nothing that runs, such as `javascript:`. */
function readUrl(value: unknown): string | undefined {
  const url = textIn(value);
  return url && /^(https?:\/\/|blob:|\/(?!\/))/i.test(url) ? url : undefined;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
