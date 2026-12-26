import { Service, computed, inject } from '@angular/core';
import { Companies } from '@marketplace/core/session/data-access';
import { NewShop } from '@marketplace/core/session/util';
import { MarketStore } from '@marketplace/core/configuration/util';

/** Where every account comes with a shop: opens it, and works for it from then on. */
@Service()
export class OwnShop {
  private readonly companies = inject(Companies);
  private readonly market = inject(MarketStore);

  /** Whether a new account gets one here. */
  readonly comesWithAccount = computed(() => {
    const { shops } = this.market.configuration().selling ?? {};
    return shops?.withAccount === true && shops.review === false;
  });

  open(shop: NewShop): Promise<void> {
    return this.companies.open(this.market.configuration().market, shop);
  }

  /** Somebody who has only their own shop never has to say that they work for it. */
  async enter(): Promise<void> {
    if (!this.comesWithAccount()) return;
    const [one, ...others] = await this.companies.list();
    if (one && !one.isCurrent && !others.length) {
      await this.companies.actFor(one.id);
    }
  }
}
