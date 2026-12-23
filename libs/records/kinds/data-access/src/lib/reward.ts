import {
  RewardLoader,
  RewardRepository,
} from '@marketplace/entities/reward/data-access';
import {
  REWARD_KIND_OPTIONS,
  REWARD_STATUSES,
  Reward,
  rewardTitle,
} from '@marketplace/entities/reward/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load rewards, and what is worth knowing about each. */
export const rewardData = recordData<Reward>({
  loader: RewardLoader,
  repository: RewardRepository,
  label: 'Reward',
  failed: 'We couldn’t load the rewards',
  titleOf: rewardTitle,
  sort: 'points',
  statuses: REWARD_STATUSES,
  choices: { status: REWARD_STATUSES, kind: REWARD_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'endsAt', label: 'Ends', kind: 'date' },
  ],
});
