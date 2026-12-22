import { Service, Signal, signal } from '@angular/core';
import { MarketConfiguration } from './market-configuration';
import { mergeConfiguration } from './merge-configuration';

/** The market being shown. Empty until `core/configuration/data-access` loads one. */
@Service()
export class MarketStore {
  private readonly current = signal(mergeConfiguration());

  readonly configuration: Signal<MarketConfiguration> =
    this.current.asReadonly();

  use(configuration: MarketConfiguration): void {
    this.current.set(configuration);
  }
}
