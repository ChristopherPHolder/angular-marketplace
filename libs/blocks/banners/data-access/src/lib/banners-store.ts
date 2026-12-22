import { ResourceRef, Service, inject } from '@angular/core';
import { ApiClient, ListRequest, Page } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { CategoryLoader } from '@marketplace/entities/category/data-access';
import { Category } from '@marketplace/entities/category/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';
import { Promotion } from '@marketplace/entities/promotion/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** undefined */
@Service()
export class BannersStore {
  private readonly promotionsLoader = inject(PromotionLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly categoriesLoader = inject(CategoryLoader);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  promotions(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Promotion> | undefined> {
    return this.promotionsLoader.list(request);
  }

  promotion(id: () => string | undefined): ResourceRef<Promotion | undefined> {
    return this.promotionsLoader.one(id);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  categories(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Category> | undefined> {
    return this.categoriesLoader.list(request);
  }

  category(id: () => string | undefined): ResourceRef<Category | undefined> {
    return this.categoriesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `call-back`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `blocks/banners/${what}`,
        about,
        answers,
      },
    );
    return sent;
  }
}
