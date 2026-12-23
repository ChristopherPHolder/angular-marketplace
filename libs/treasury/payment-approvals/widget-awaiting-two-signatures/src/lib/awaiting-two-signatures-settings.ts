import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAwaitingTwoSignaturesOptions } from './awaiting-two-signatures-options';

/** What the studio asks about “Awaiting two signatures”. */
export const awaitingtwosignaturesSettings = widgetSettings(
  readAwaitingTwoSignaturesOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 24,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
