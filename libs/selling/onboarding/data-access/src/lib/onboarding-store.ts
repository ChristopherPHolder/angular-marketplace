import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Page, reloadOn } from '@marketplace/core/api/util';
import { Companies } from '@marketplace/core/session/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import {
  BusinessDetails,
  ShopApplication,
} from '@marketplace/selling/onboarding/util';

/** The shop somebody runs, or wants to: from the first question to its first buyers. */
@Service()
export class OnboardingStore {
  private readonly loader = inject(SellerLoader);
  private readonly listings = inject(ListingLoader);
  private readonly repository = inject(SellerRepository);
  private readonly companies = inject(Companies);
  private readonly market = inject(MarketStore);
  private readonly user = inject(Session).user;
  private readonly version = signal(0);

  /**
   * A page with the shop they asked for, also before anybody let it in. Not one
   * they only help in.
   */
  own(): ResourceRef<Page<Seller> | undefined> {
    const found = this.loader.list(() => {
      const user = this.user();
      return (
        user && { filters: { userId: user.id }, sort: '-joinedAt', pageSize: 1 }
      );
    });
    return reloadOn(found, this.version);
  }

  /** How many things they have put up, drafts as well. */
  listingCount(seller: () => Seller | undefined): Signal<number | undefined> {
    const page = this.listings.list(() => {
      const sellerId = seller()?.id;
      return sellerId ? { filters: { sellerId }, pageSize: 1 } : undefined;
    });
    return computed(() => (page.hasValue() ? page.value().total : undefined));
  }

  /** Whether somebody from the market has a look at a shop before anything is on sale. */
  readonly isReviewed = computed(
    () => this.market.configuration().selling?.shops?.review !== false,
  );

  async apply(application: ShopApplication): Promise<void> {
    if (this.isReviewed()) await this.ask(application);
    else {
      const { market } = this.market.configuration();
      await this.companies.open(market, application);
    }
    this.refresh();
  }

  private async ask(application: ShopApplication): Promise<void> {
    const { id = '' } = this.user() ?? {};
    const draft: SellerDraft = { ...application, userId: id, specialties: [] };
    await this.repository.create(draft);
  }

  async change(
    id: string,
    changes: Partial<BusinessDetails & Pick<Seller, 'kind'>>,
  ): Promise<Seller> {
    const seller = await this.repository.change(id, changes);
    this.refresh();
    return seller;
  }

  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
