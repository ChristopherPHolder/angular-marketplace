import { Options } from '@marketplace/core/configuration/util';

const LINES = ['side', 'middle'] as const;

export interface TimelineOptions {
  readonly line: (typeof LINES)[number];
  readonly now: boolean;
}

export const DEFAULTS: TimelineOptions = { line: 'middle', now: true };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ line, now }: Options): TimelineOptions {
  return {
    line: LINES.find((known) => known === line) ?? DEFAULTS.line,
    now: typeof now === 'boolean' ? now : DEFAULTS.now,
  };
}
