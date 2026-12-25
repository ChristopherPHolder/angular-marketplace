import { safeWebsite } from '@marketplace/toolkit/urls';
import { partsOf, textIn } from '@marketplace/fields/shared';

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
