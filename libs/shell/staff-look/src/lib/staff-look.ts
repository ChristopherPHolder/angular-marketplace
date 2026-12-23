import {
  EnvironmentInjector,
  Service,
  inject,
  runInInjectionContext,
} from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { ConfigurationLoader } from '@marketplace/core/configuration/data-access';
import {
  MarketConfiguration,
  MarketStore,
} from '@marketplace/core/configuration/util';
import { restoreLanguage } from '@marketplace/core/localization/data-access';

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

/** Whoever comes back from working on a market sees it like everybody else. */
export const leaveStaffLook: CanActivateFn = async (...route) => {
  const look = inject(StaffLook);
  const injector = inject(EnvironmentInjector);
  await look.leave();
  await runInInjectionContext(injector, () => restoreLanguage(...route));
  return true;
};
