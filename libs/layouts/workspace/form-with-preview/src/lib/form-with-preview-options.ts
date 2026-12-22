import { Options } from '@marketplace/core/configuration/util';

const PREVIEW_AS_CHOICES = ['phone', 'desktop'] as const;
const PREVIEW_SIDES = ['start', 'end'] as const;

export interface FormWithPreviewOptions {
  readonly previewAs: (typeof PREVIEW_AS_CHOICES)[number];
  readonly previewSide: (typeof PREVIEW_SIDES)[number];
}

export const DEFAULTS: FormWithPreviewOptions = {
  previewAs: 'phone',
  previewSide: 'end',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  previewAs,
  previewSide,
}: Options): FormWithPreviewOptions {
  return {
    previewAs:
      PREVIEW_AS_CHOICES.find((known) => known === previewAs) ??
      DEFAULTS.previewAs,
    previewSide:
      PREVIEW_SIDES.find((known) => known === previewSide) ??
      DEFAULTS.previewSide,
  };
}
