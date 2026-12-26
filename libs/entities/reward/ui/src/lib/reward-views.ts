import { KindViews } from '@marketplace/core/kinds/util';
import { Reward, REWARD_KIND } from '@marketplace/entities/reward/model';
import { RewardHighlight } from './reward-highlight/reward-highlight';

/** What only rewards have, for the views and pages that all kinds share. */
export const REWARD_VIEWS: KindViews<Reward> = {
  kind: REWARD_KIND,
  highlight: RewardHighlight,
};
