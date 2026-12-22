export type FileKind = 'image' | 'video' | 'audio' | 'document' | 'other';

/** What a file picker or a drop gives. A `File` fits. */
export interface NamedFile {
  readonly name: string;
  readonly type: string;
}

const TYPES: Readonly<Record<string, string>> = {
  avif: 'image/avif',
  csv: 'text/csv',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  gif: 'image/gif',
  glb: 'model/gltf-binary',
  heic: 'image/heic',
  jpeg: 'image/jpeg',
  jpg: 'image/jpeg',
  m4a: 'audio/mp4',
  mov: 'video/quicktime',
  mp3: 'audio/mpeg',
  mp4: 'video/mp4',
  pdf: 'application/pdf',
  png: 'image/png',
  svg: 'image/svg+xml',
  txt: 'text/plain',
  webm: 'video/webm',
  webp: 'image/webp',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  zip: 'application/zip',
};

const SIZE_UNITS = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const;

/** "2.4 MB" in the visitor's language. Counts in thousands, as phones and Macs do. */
export function formatFileSize(bytes: number, language = 'en'): string {
  let value = bytes;
  let step = 0;
  // 999.95 would be written as "1,000 kB".
  while (value >= 999.95 && step < SIZE_UNITS.length - 1) {
    value /= 1000;
    step++;
  }
  return new Intl.NumberFormat(language, {
    style: 'unit',
    unit: SIZE_UNITS[step],
    unitDisplay: step ? 'short' : 'long',
    maximumFractionDigits: 1,
  }).format(value);
}

/** Lowercase and without the dot. Empty for `README` and `.env`. */
export function extensionOf(name: string): string {
  return /[^/\\]\.([^./\\]+)$/.exec(name)?.[1].toLowerCase() ?? '';
}

/** Browsers leave the type empty for files they don't know, such as HEIC photos. */
export function typeOf({ name, type }: NamedFile): string {
  return type || (TYPES[extensionOf(name)] ?? 'application/octet-stream');
}

export function kindOf(file: NamedFile): FileKind {
  const type = typeOf(file);
  const [family] = type.split('/');
  if (family === 'image' || family === 'video' || family === 'audio') {
    return family;
  }
  return family === 'text' || /pdf|word|officedocument/.test(type)
    ? 'document'
    : 'other';
}

/**
 * Follows the rules of `<input accept>`, such as `image/*,.pdf`. Needed for
 * dropped files, which the browser doesn't check. The server checks again.
 */
export function isAccepted(file: NamedFile, accept: string): boolean {
  const rules = accept
    .toLowerCase()
    .split(',')
    .map((rule) => rule.trim())
    .filter(Boolean);
  const type = typeOf(file).toLowerCase();
  const name = file.name.toLowerCase();
  return (
    !rules.length ||
    rules.some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
      return type === rule;
    })
  );
}
