import type { Purpose } from '@marketplace/core/configuration/util';

export interface PurposeWords {
  /** In English, for the `text` pipe. */
  readonly label: string;
  /** What exactly happens, and what for. */
  readonly help: string;
}

/** What each purpose is called wherever somebody reads about it. */
export const PURPOSE_WORDS: Readonly<Record<Purpose, PurposeWords>> = {
  measuring: {
    label: 'Count what people use',
    help: 'We count which pages and buttons are used, so we know what to make better. Nobody’s name is in it.',
  },
  suggestions: {
    label: 'Suggest what fits you',
    help: 'We remember in this browser what you looked at and searched for.',
  },
  marketing: {
    label: 'Show you our offers elsewhere',
    help: 'Other sites may learn that you were here, and show you our offers.',
  },
};
