import { Service, Signal, computed, signal } from '@angular/core';
import { MarketConfiguration } from './market-configuration';
import { mergeConfiguration } from './merge-configuration';

type Adapt = (configuration: MarketConfiguration) => MarketConfiguration;

/** The market being shown. Empty until `core/configuration/data-access` loads one. */
@Service()
export class MarketStore {
  private readonly current = signal(mergeConfiguration());
  private readonly adapt = signal<Adapt>((configuration) => configuration);

  readonly configuration: Signal<MarketConfiguration> = computed(() =>
    this.adapt()(this.current()),
  );

  use(configuration: MarketConfiguration): void {
    this.current.set(configuration);
  }

  /** Shows somebody a market that differs from what others see, such as in a test. */
  adaptWith(adapt: Adapt): void {
    this.adapt.set(adapt);
  }
}
