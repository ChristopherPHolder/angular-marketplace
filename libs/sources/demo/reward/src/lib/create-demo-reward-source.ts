import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { RewardSource } from '@marketplace/entities/reward/contract';
import {
  Reward,
  RewardDraft,
  canRewardBecome,
  rewardTitle,
  selectRewards,
  rewardProblem,
} from '@marketplace/entities/reward/model';

import { makeRewards } from './make-rewards';

/** Rewards that live in memory. What people change stays until the server stops. */
export function createDemoRewardSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): RewardSource {
  const demo = connection.market(market);

  const settle = (item: Reward): Reward => item;
  const table = demo.table<Reward>('reward', rewardTitle, (start, chance) =>
    makeRewards(start, chance).map(settle),
  );

  return demoSource<Reward, RewardDraft, Reward>({
    label: 'reward',
    table,
    select: selectRewards,
    begin: (draft, id) => ({ status: 'draft', redeemed: 0, ...draft, id }),
    settle,

    canBecome: canRewardBecome,
    problem: (after) => rewardProblem(after),
  });
}
