import { Day, isDay } from '@marketplace/toolkit/dates';
import { safeWebsite } from '@marketplace/toolkit/urls';

/** A promise somebody else checked, such as an organic label or an appraisal. */
export interface Certificate {
  readonly name: string;
  readonly issuer?: string;
  readonly number?: string;
  /** The last day on which it counts. */
  readonly validUntil?: Day;
  /** Where to look it up. */
  readonly url?: string;
}

/** Takes one, some, or only their names. */
export function readCertificate(
  value: unknown,
): readonly Certificate[] | undefined {
  const certificates = (Array.isArray(value) ? value : [value]).flatMap(
    (one): Certificate[] => {
      const parts = partsOf(typeof one === 'string' ? { name: one } : one);
      const name = textIn(parts['name']);
      if (!name) return [];
      const issuer = textIn(parts['issuer']);
      const number = textIn(parts['number']);
      const day = textIn(parts['validUntil']) ?? '';
      const url = safeWebsite(textIn(parts['url']) ?? '');
      return [
        {
          name,
          ...(issuer ? { issuer } : {}),
          ...(number ? { number } : {}),
          ...(isDay(day) ? { validUntil: day } : {}),
          ...(url ? { url } : {}),
        },
      ];
    },
  );
  return certificates.length ? certificates : undefined;
}

/** On its last day it still counts. */
export function isExpired({ validUntil }: Certificate, today: Day): boolean {
  return validUntil !== undefined && validUntil < today;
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
