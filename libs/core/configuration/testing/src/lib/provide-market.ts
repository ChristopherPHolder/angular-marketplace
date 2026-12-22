import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ConfigurationLayer,
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';

/**
 * Among the providers of a test: `provideMarket({ modules: ['purchase/bag'] })` for
 * one setting on top of the defaults, `provideMarket(marketMother.homes())` for a whole market.
 */
export function provideMarket(
  ...layers: readonly ConfigurationLayer[]
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() =>
      inject(MarketStore).use(mergeConfiguration(...layers)),
    ),
  ]);
}

/** During a test, such as when a market changes its words. */
export function useMarket(...layers: readonly ConfigurationLayer[]): void {
  TestBed.inject(MarketStore).use(mergeConfiguration(...layers));
}
