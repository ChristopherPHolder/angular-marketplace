import { Service, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';

/** Which domains, such as `purchase/bag`, the current market switched on. */
@Service()
export class Modules {
  private readonly market = inject(MarketStore);
  private readonly on = computed(
    () => new Set(this.market.configuration().modules),
  );

  /** Reactive when read in a template or `computed()`. */
  isOn(module: string): boolean {
    return this.on().has(module);
  }

  /** Whether the domain of a page is there: `purchase/offers/offer/demo:1` is one of `purchase/offers`. */
  hasPage(path: string): boolean {
    return this.isOn(path.split(/[/?]/, 2).join('/'));
  }
}
