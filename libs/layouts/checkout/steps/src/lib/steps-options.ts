import { Options } from '@marketplace/core/configuration/util';

const PROGRESS_CHOICES = ['beside', 'top'] as const;

export interface StepsOptions {
  readonly progress: (typeof PROGRESS_CHOICES)[number];
  /** Otherwise it stands below the current step. */
  readonly orderButton: boolean;
}

export const STEPS_DEFAULTS: StepsOptions = {
  progress: 'beside',
  orderButton: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readStepsOptions({
  progress,
  orderButton,
}: Options): StepsOptions {
  return {
    progress:
      PROGRESS_CHOICES.find((known) => known === progress) ??
      STEPS_DEFAULTS.progress,
    orderButton:
      typeof orderButton === 'boolean'
        ? orderButton
        : STEPS_DEFAULTS.orderButton,
  };
}
