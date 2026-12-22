import { safeWebsite } from '@marketplace/toolkit/urls';

export interface WebLink {
  readonly url: string;
  /** What to call it. The name of the site when it is left out. */
  readonly label?: string;
}

/** An address, or one with a label. Only websites pass: never `javascript:`. */
export function readLink(value: unknown): WebLink | undefined {
  const { url, label } = partsOf(
    typeof value === 'string' ? { url: value } : value,
  );
  const address = safeWebsite(textIn(url) ?? '');
  if (!address) return undefined;
  const text = textIn(label);
  return text ? { url: address, label: text } : { url: address };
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
