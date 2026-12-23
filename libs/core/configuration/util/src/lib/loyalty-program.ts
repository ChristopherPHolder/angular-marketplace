import type { MarketConfiguration } from './market-configuration';

/** The rules of a market without gaps. */
export type LoyaltyProgram = Required<
  NonNullable<MarketConfiguration['loyalty']>
>;
export type LoyaltyLevel = LoyaltyProgram['levels'][number];
export type LoyaltyReward = LoyaltyProgram['rewards'][number];

/** For a market that switched points on and said nothing else. */
const USUAL: LoyaltyProgram = {
  pointsPerUnit: 1,
  validMonths: 24,
  levels: [
    { name: 'Member', from: 0, perks: ['Points for everything you buy'] },
    {
      name: 'Regular',
      from: 500,
      perks: ['Points for everything you buy', 'Half a point more for each'],
      factor: 1.5,
    },
    {
      name: 'Friend of the house',
      from: 2000,
      perks: [
        'Points for everything you buy',
        'Twice the points',
        'Free delivery on every order',
      ],
      factor: 2,
    },
  ],
  rewards: [
    {
      id: 'delivery',
      name: 'Free delivery',
      points: 150,
      kind: 'free-delivery',
    },
    {
      id: 'five',
      name: '5 off your next order',
      points: 400,
      kind: 'amount',
      value: 5,
    },
    {
      id: 'tenth',
      name: 'A tenth off your next order',
      points: 900,
      kind: 'percentage',
      value: 10,
    },
  ],
};

/** What counts in a market, with the lowest level first. */
export function loyaltyProgramOf({
  loyalty = {},
}: Pick<MarketConfiguration, 'loyalty'>): LoyaltyProgram {
  const rules = { ...USUAL, ...loyalty };
  return {
    ...rules,
    levels: [...rules.levels].sort((one, other) => one.from - other.from),
    rewards: [...rules.rewards].sort((one, other) => one.points - other.points),
  };
}
