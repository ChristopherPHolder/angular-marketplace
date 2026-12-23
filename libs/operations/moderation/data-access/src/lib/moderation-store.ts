import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { RecordHistories } from '@marketplace/core/activity/util';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { AbuseReportRepository } from '@marketplace/entities/abuse-report/data-access';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';
import {
  HouseRules,
  readHouseRules,
  toHouseRulesForm,
} from '@marketplace/operations/moderation/util';

/** What was decided about a listing, and what its seller reads. */
export interface ListingDecision {
  readonly value: 'live' | 'rejected';
  readonly words?: string;
}

/** So many tell what is usual, and are quick to compare. */
const TO_COMPARE = 60;

/** Looking at listings before others do. */
@Service()
export class ModerationStore {
  private readonly listings = inject(ListingLoader);
  private readonly repository = inject(ListingRepository);
  private readonly sellers = inject(SellerRepository);
  private readonly abuseReports = inject(AbuseReportRepository);
  private readonly histories = inject(RecordHistories);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** What waits, whoever has waited longest first. */
  queue(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    // The desk stays as it is while the queue loads again after a decision.
    return reloadOn(
      this.listings.list(() => {
        const asked = request();
        return (
          asked && {
            sort: 'publishedAt',
            ...asked,
            filters: { ...asked.filters, status: 'review' },
          }
        );
      }),
      this.version,
    );
  }

  one(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listings.one(id);
  }

  /** How many wait. */
  count(): Signal<number | undefined> {
    const page = this.queue(() => ({ pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** Live ones that could look like it: of the same category, and of its seller. */
  others(
    listing: () => Listing | undefined,
  ): ResourceRef<readonly Listing[] | undefined> {
    return resource({
      params: () => {
        const { id, categoryId, sellerId } = listing() ?? {};
        return id ? { categoryId, sellerId } : undefined;
      },
      loader: async ({ params: { categoryId = '', sellerId = '' } }) => {
        const alike: readonly ListRequest[] = [
          { filters: { status: 'live', categoryId } },
          { filters: { sellerId } },
        ];
        const pages = await Promise.all(
          alike.map((request) =>
            this.repository.list({ ...request, pageSize: TO_COMPARE }),
          ),
        );
        const all = pages.flatMap(({ items }) => items);
        return [...new Map(all.map((one) => [one.id, one])).values()];
      },
    });
  }

  /** What is live now, to see what other rules would find. */
  live(): ResourceRef<Page<Listing> | undefined> {
    return this.listings.list(() => ({
      filters: { status: 'live' },
      sort: '-publishedAt',
      pageSize: 100,
    }));
  }

  // Parts of a page ask for the next two. They get their listing later, so
  // nothing can be known about it while they are constructed.
  seller(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return resource({
      params: id,
      loader: ({ params }) => this.sellers.get(params),
    });
  }

  /** What people said about this listing before. */
  reports(
    listingId: () => string | undefined,
  ): ResourceRef<Page<AbuseReport> | undefined> {
    return resource({
      params: listingId,
      loader: ({ params }) =>
        this.abuseReports.list({ filters: { listingId: params } }),
    });
  }

  rules(): ResourceRef<HouseRules | undefined> {
    return resource({
      id: `house-rules:${this.market.configuration().market}`,
      loader: async () => readHouseRules(await this.api.get(this.rulesPath())),
    });
  }

  async saveRules(rules: HouseRules): Promise<HouseRules> {
    return readHouseRules(
      await this.api.put(this.rulesPath(), toHouseRulesForm(rules)),
    );
  }

  /** The seller reads the words once it is decided, and not before. */
  async decide(
    { id }: Listing,
    { value, words }: ListingDecision,
  ): Promise<Listing> {
    const decided = await this.repository.change(id, { status: value });
    if (words) await this.histories.say({ entities: 'listings', id }, words);
    this.refresh();
    return decided;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  private rulesPath(): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/operations/moderation/house-rules`;
  }
}
