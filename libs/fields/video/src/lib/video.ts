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
  const seconds = readSize(parts['seconds']);
  return {
    url: url ?? '',
    title: textIn(parts['title']) ?? '',
    ...(poster ? { poster } : {}),
    ...(seconds ? { seconds } : {}),
    ...(chosen ? { file: chosen } : {}),
  };
}

/** `3:05` for 185 seconds. */
export function writeLength(seconds: number): string {
  const all = Math.round(seconds);
  const [hours, minutes, rest] = [
    Math.floor(all / 3600),
    Math.floor(all / 60) % 60,
    all % 60,
  ];
  const digits = (part: number) => String(part).padStart(2, '0');
  return hours
    ? `${hours}:${digits(minutes)}:${digits(rest)}`
    : `${minutes}:${digits(rest)}`;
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
