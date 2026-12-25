import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReputationScoreOptions } from './reputation-score-options';

/** What the studio asks about “Reputation score”. */
export const reputationScoreSettings = widgetSettings(
  readReputationScoreOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'goal',
      label: 'The rating a seller should reach',
      type: 'number',
      min: 1,
      max: 4.9,
    },
    {
      name: 'showsWaiting',
      label: 'Say how many reviews wait for an answer',
      type: 'yes-no',
    },
  ],
);
