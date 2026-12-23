import { ResourceRef, Service, inject, resource, signal } from '@angular/core';
import { reloadOn, wholeList } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  MarketPrices,
  PricingRule,
  priceChange,
} from '@marketplace/selling/repricing/util';
import { SellingServer } from '@marketplace/selling/sales/data-access';

/** More than this nobody looks through. A rule on our server knows no limit. */
const MOST_TO_LOOK_AT = 500;

/** What a seller asks for things, next to what others ask. */
@Service()
export class RepricingStore {
  private readonly repository = inject(ListingRepository);
  private readonly server = inject(SellingServer);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Everything they sell for a fixed price right now. */
  listings(): ResourceRef<readonly Listing[] | undefined> {
    const found = resource({
      id: this.idFor('listings'),
      loader: () =>
        wholeList(
          (asked) =>
            this.repository.list({
              ...asked,
              side: 'selling',
              filters: { status: 'live', saleMode: 'fixed-price' },
            }),
          MOST_TO_LOOK_AT,
        ),
    });
    return reloadOn(found, () => this.version());
  }

  /** What others ask, in the categories they sell in. */
  prices(): ResourceRef<MarketPrices | undefined> {
    return resource({
      id: this.idFor('prices'),
      loader: () => this.server.get<MarketPrices>('market-prices'),
    });
  }

  rules(): ResourceRef<readonly PricingRule[] | undefined> {
    return resource({
      id: this.idFor('rules'),
      loader: () => this.server.get<readonly PricingRule[]>('pricing-rules'),
    });
  }

  /** Those that are on work at once, and then every hour. */
  async saveRules(
    rules: readonly PricingRule[],
  ): Promise<readonly PricingRule[]> {
    const saved = await this.server.put<readonly PricingRule[]>(
      'pricing-rules',
      rules,
    );
    this.refresh();
    return saved;
  }

  async changePrice(listing: Listing, amount: number): Promise<Listing> {
    const changed = await this.repository.change(
      listing.id,
      priceChange(listing, amount),
    );
    this.refresh();
    return changed;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  private idFor(what: string): string {
    return `repricing:${this.market.configuration().market}:${what}`;
  }
}
