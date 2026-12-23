import type { MarketConfiguration } from '../market-configuration';

/** What a version of a test can change: how a market looks, not what it sells. */
export type TestChanges = Partial<
  Pick<
    MarketConfiguration,
    'theme' | 'texts' | 'pages' | 'interactions' | 'frame' | 'frameOptions'
  >
>;

/** Two or more versions of a market at the same time, to see which one works better. */
export interface MarketTest {
  readonly name: string;
  readonly label: string;
  /** What somebody thinks will happen, written down before it does. */
  readonly question?: string;
  /** What has to happen more often, such as `order.placed`. */
  readonly goal: string;
  readonly state: 'draft' | 'running' | 'over';
  /** Percent of the visitors who take part. The others see the market as it is. */
  readonly share: number;
  /** The first one is the market as it is. */
  readonly versions: readonly TestVersion[];
  readonly from?: string;
  readonly until?: string;
}

export interface TestVersion {
  readonly name: string;
  readonly label: string;
  readonly changes: TestChanges;
}
