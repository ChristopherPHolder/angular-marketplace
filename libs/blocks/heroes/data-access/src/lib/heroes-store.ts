import { ResourceRef, Service, inject } from '@angular/core';
import { ApiClient, ListRequest, Page } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { CategoryLoader } from '@marketplace/entities/category/data-access';
import { Category } from '@marketplace/entities/category/model';
import { GuideLoader } from '@marketplace/entities/guide/data-access';
import { Guide } from '@marketplace/entities/guide/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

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
export class HeroesStore {
  private readonly listingsLoader = inject(ListingLoader);
  private readonly categoriesLoader = inject(CategoryLoader);
  private readonly guidesLoader = inject(GuideLoader);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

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

  guides(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Guide> | undefined> {
    return this.guidesLoader.list(request);
  }

  guide(id: () => string | undefined): ResourceRef<Guide | undefined> {
    return this.guidesLoader.one(id);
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
        kind: `blocks/heroes/${what}`,
        about,
        answers,
      },
    );
    return sent;
  }
}
