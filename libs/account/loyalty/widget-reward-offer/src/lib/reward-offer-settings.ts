import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRewardOfferOptions } from './reward-offer-options';

/** What the studio asks about “Reward offer”. */
export const rewardOfferSettings = widgetSettings(readRewardOfferOptions, [
  { name: 'title', label: 'Title', type: 'text' },
  {
    name: 'reward',
    label: 'Which reward',
    type: 'text',
    help: 'Its id, or nothing for the one that is closest',
  },
]);
