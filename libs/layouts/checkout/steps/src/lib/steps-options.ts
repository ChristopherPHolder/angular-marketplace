import { Options } from '@marketplace/core/configuration/util';

const PROGRESS_CHOICES = ['beside', 'top'] as const;

export interface StepsOptions {
  readonly progress: (typeof PROGRESS_CHOICES)[number];
  readonly card: boolean;
}

export const DEFAULTS: StepsOptions = { progress: 'beside', card: true };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ progress, card }: Options): StepsOptions {
  return {
    progress:
      PROGRESS_CHOICES.find((known) => known === progress) ?? DEFAULTS.progress,
    card: typeof card === 'boolean' ? card : DEFAULTS.card,
  };
}
