import {
  RewardCard,
  RewardHighlight,
  RewardInspector,
  RewardLabel,
  RewardRow,
  RewardWays,
} from '@marketplace/entities/reward/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws rewards. */
export const rewardViews: RecordViews = {
  input: 'reward',
  inputs: 'rewards',
  ways: RewardWays,
  row: RewardRow,
  card: RewardCard,
  label: RewardLabel,
  inspector: RewardInspector,
  looks: [RewardLabel, RewardHighlight, RewardCard],
};
