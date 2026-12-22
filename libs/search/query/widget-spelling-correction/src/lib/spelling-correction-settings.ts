import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSpellingCorrectionOptions } from './spelling-correction-options';

/** What the studio asks about “Spelling correction”. */
export const spellingcorrectionSettings = widgetSettings(
  readSpellingCorrectionOptions,
  [{ name: 'question', label: 'Words before the better one', type: 'text' }],
);
