import {
  MarketConfiguration,
  MarketTest,
  TestVersion,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { groupOf } from './group-of';

/** Those that run on a day such as `2026-07-01`. */
export const runningTests = (
  tests: readonly MarketTest[] = [],
  today: string,
): readonly MarketTest[] =>
  tests.filter(
    ({ state, from = '', until = '9' }) =>
      state === 'running' && from <= today && today <= until,
  );

/**
 * The version somebody sees, the same on every visit. Nothing for those who
 * don't take part: they see the market as it is, and don't count.
 */
export function versionFor(
  { name, share, versions }: MarketTest,
  visitor: string | undefined,
): TestVersion | undefined {
  if (visitor === undefined || !versions.length) return undefined;
  // Whether somebody takes part must say nothing about which version they see.
  if (groupOf(`${name}:share:${visitor}`, 100) >= share) return undefined;
  return versions[groupOf(`${name}:${visitor}`, versions.length)];
}

/** The market with what this visitor's versions change. */
export function withTests(
  configuration: MarketConfiguration,
  visitor: string | undefined,
): MarketConfiguration {
  const versions = (configuration.tests ?? []).flatMap(
    (test) => versionFor(test, visitor) ?? [],
  );
  return versions.length
    ? mergeConfiguration(configuration, ...versions.map((one) => one.changes))
    : configuration;
}
