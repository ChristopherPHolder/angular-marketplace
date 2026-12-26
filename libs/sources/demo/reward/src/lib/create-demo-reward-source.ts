import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Reward,
  REWARD_KIND,
  RewardDraft,
  rewardProblem,
} from '@marketplace/entities/reward/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeRewards } from './make-rewards';

/** Rewards that live in memory. What people change stays until the server stops. */
export function createDemoRewardSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Reward, RewardDraft> {
  const demo = connection.market(market);

  const settle = (item: Reward): Reward => item;
  const table = demo.tableOf(REWARD_KIND, makeRewards, settle);

  return demoSource<Reward, RewardDraft, Reward>({
    kind: REWARD_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', redeemed: 0, ...draft, id }),
    settle,
    problem: (after) => rewardProblem(after),
  });
}
