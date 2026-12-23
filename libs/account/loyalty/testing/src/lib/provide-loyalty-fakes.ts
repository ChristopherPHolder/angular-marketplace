import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  LoyaltyAnswer,
  PointsEntry,
  RewardVoucher,
  ledgerOf,
  membershipOf,
} from '@marketplace/account/loyalty/util';
import {
  LoyaltyProgram,
  loyaltyProgramOf,
} from '@marketplace/core/configuration/util';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';

/** Where the backend answers. */
export const LOYALTY_PATH = 'markets/wheels/areas/account/loyalty';

const RULES = loyaltyProgramOf({
  loyalty: {
    levels: [
      { name: 'Blue', from: 0, perks: ['Points for everything'] },
      {
        name: 'Gold',
        from: 500,
        perks: ['Points for everything', 'Free delivery'],
        factor: 2,
      },
    ],
    rewards: [
      { id: 'mug', name: 'A mug', points: 200, kind: 'gift' },
      {
        id: 'tenth',
        name: 'A tenth off',
        points: 900,
        kind: 'percentage',
        value: 10,
      },
    ],
  },
});

export interface LoyaltySeed {
  readonly isSignedIn?: boolean;
  /** What somebody bought for, in points. */
  readonly points?: number;
  readonly vouchers?: readonly RewardVoucher[];
  readonly rules?: Partial<LoyaltyProgram>;
}

/** As the backend would say it, one order a week before the tests' today. */
export function loyaltyAnswer({
  points = 300,
  vouchers = [],
  rules = {},
}: LoyaltySeed = {}): LoyaltyAnswer {
  const all = { ...RULES, ...rules };
  const entries: readonly PointsEntry[] = points
    ? [
        {
          id: 'demo:1',
          at: '2026-03-02T10:00:00.000Z',
          points,
          what: 'M-1001',
          kind: 'order',
        },
      ]
    : [];
  return {
    rules: all,
    membership: membershipOf(points, all),
    ledger: ledgerOf(entries, all.validMonths, new Date('2026-03-09')),
    vouchers,
  };
}

/** Ada has 300 points, and a mug costs 200. */
export function provideLoyaltyFakes(
  seed: LoyaltySeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideRouter([]),
    provideMarket({ market: 'wheels' }),
    provideApiClientFake(),
    provideNoLayouts(),
    provideWidgetRegistryFake(),
    ...(seed.isSignedIn === false ? [] : [provideSignedInUser()]),
    provideEnvironmentInitializer(() => {
      inject(ApiClientFake).onGet(LOYALTY_PATH, loyaltyAnswer(seed));
    }),
  ]);
}
