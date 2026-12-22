import { Picture } from '@marketplace/core/media/util';
import {
  LINE_KINDS,
  LineKind,
  RichLine,
  RichSpan,
  RichText,
  joinSpans,
} from './rich-text';

const SAFE = ['http:', 'https:', 'mailto:', 'tel:'];

/** A link that can't run anything, or `undefined`. */
export function safeLink(link: unknown): string | undefined {
  if (typeof link !== 'string') return undefined;
  const text = link.trim();
  // Within the marketplace. Two slashes would lead to another website.
  if (/^\/(?![/\\])/.test(text)) return text;
  try {
    return SAFE.includes(new URL(text).protocol) ? text : undefined;
  } catch {
    return undefined;
  }
}

/** What people type: `example.com` means a website. */
export function linkFrom(typed: string): string | undefined {
  const text = typed.trim();
  if (/^[^\s@:/]+@[^\s@:/]+\.[^\s@:/]+$/.test(text)) return `mailto:${text}`;
  if (/^[\w-]+(\.[\w-]+)+([/?#]|$)/.test(text)) return `https://${text}`;
  return safeLink(text);
}

/**
 * Keeps what is known to be harmless and drops the rest. For everything that
 * comes from outside: a request, the database, an older version of the app.
 */
export function cleanText(value: unknown): RichText {
  const lines = isRecord(value) ? value['lines'] : undefined;
  return { lines: Array.isArray(lines) ? lines.flatMap(cleanLine) : [] };
}

function cleanLine(line: unknown): RichLine[] {
  if (!isRecord(line)) return [];
  const kind = LINE_KINDS.find((one) => one === line['kind']) ?? 'paragraph';
  if (kind === 'picture') return cleanPicture(kind, line['picture']);
  const spans = Array.isArray(line['text']) ? line['text'] : [];
  return [{ kind, text: joinSpans(spans.flatMap(cleanSpan)) }];
}

function cleanSpan(span: unknown): RichSpan[] {
  if (!isRecord(span) || typeof span['text'] !== 'string') return [];
  const link = safeLink(span['link']);
  return [
    {
      text: span['text'],
      ...(span['bold'] === true && { bold: true }),
      ...(span['italic'] === true && { italic: true }),
      ...(link && { link }),
    },
  ];
}

function cleanPicture(kind: LineKind, picture: unknown): RichLine[] {
  if (!isRecord(picture)) return [];
  const src = safeLink(picture['src']);
  const [width, height] = [Number(picture['width']), Number(picture['height'])];
  if (!src || !(width > 0) || !(height > 0)) return [];
  const alt = typeof picture['alt'] === 'string' ? picture['alt'] : '';
  const clean: Picture = { src, alt, width, height };
  return [{ kind, text: [], picture: clean }];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
