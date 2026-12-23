import { Service, inject } from '@angular/core';
import { ConfigurationLoader } from '@marketplace/core/configuration/data-access';
import {
  MarketConfiguration,
  MarketStore,
} from '@marketplace/core/configuration/util';

/**
 * Whoever runs a market works in the app's own look and in English, whatever
 * they do to the market. This puts that on and takes it off again.
 */
@Service()
export class StaffLook {
  private readonly store = inject(MarketStore);
  private readonly loader = inject(ConfigurationLoader);
  private market?: string;

  /** @param configuration for the staff of the market that is open */
  enter(configuration: MarketConfiguration): void {
    this.market = configuration.market;
    this.store.use(configuration);
  }

  /** Back to the market, with whatever was published meanwhile. */
  async leave(): Promise<void> {
    const { market } = this;
    if (!market) return;
    this.market = undefined;
    this.loader.forget(market);
    // Somebody may have gone on to another market, which looks right already.
    if (this.store.configuration().market !== market) return;
    this.store.use(await this.loader.load(market));
  }
}
