import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  MarketingCampaignLoader,
  MarketingCampaignRepository,
} from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
  MarketingCampaignStatus,
  nextMarketingCampaignStatuses,
} from '@marketplace/entities/marketing-campaign/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<MarketingCampaignStatus>[] = [
  { value: 'running', label: 'Start' },
  { value: 'done', label: 'Mark as done' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Draws and competitions. */
@Service()
export class ContestsStore {
  private readonly marketingCampaignsLoader = inject(MarketingCampaignLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(MarketingCampaignRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Marketing campaigns, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<MarketingCampaign> | undefined> {
    const found = this.marketingCampaignsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(
    id: () => string | undefined,
  ): ResourceRef<MarketingCampaign | undefined> {
    return this.marketingCampaignsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    marketingCampaign: MarketingCampaign,
  ): readonly NextStep<MarketingCampaignStatus>[] {
    const next = nextMarketingCampaignStatuses(marketingCampaign);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    marketingCampaign: MarketingCampaign,
    status: MarketingCampaignStatus,
  ): Promise<MarketingCampaign> {
    const moved = await this.repository.change(marketingCampaign.id, {
      status,
    });
    this.refresh();
    return moved;
  }

  async add(draft: MarketingCampaignDraft): Promise<MarketingCampaign> {
    const marketingCampaign = await this.repository.create(draft);
    this.refresh();
    return marketingCampaign;
  }

  async change(
    id: string,
    changes: Partial<MarketingCampaignDraft>,
  ): Promise<MarketingCampaign> {
    const marketingCampaign = await this.repository.change(id, changes);
    this.refresh();
    return marketingCampaign;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `take-part`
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
        kind: `marketing/contests/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
