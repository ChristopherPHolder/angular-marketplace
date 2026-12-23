import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import {
  Partner,
  PartnerDraft,
  PartnerStatus,
  nextPartnerStatuses,
} from '@marketplace/entities/partner/model';
import { RateCardLoader } from '@marketplace/entities/rate-card/data-access';
import { RateCard } from '@marketplace/entities/rate-card/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PartnerStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
  { value: 'ended', label: 'End it', isFinal: true },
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

/** Companies that move our customers' money. */
@Service()
export class PaymentProvidersStore {
  private readonly partnersLoader = inject(PartnerLoader);
  private readonly rateCardsLoader = inject(RateCardLoader);
  private readonly repository = inject(PartnerRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Partners, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Partner> | undefined> {
    const found = this.partnersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Partner | undefined> {
    return this.partnersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'applied' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(partner: Partner): readonly NextStep<PartnerStatus>[] {
    const next = nextPartnerStatuses(partner);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(partner: Partner, status: PartnerStatus): Promise<Partner> {
    const moved = await this.repository.change(partner.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PartnerDraft): Promise<Partner> {
    const partner = await this.repository.create(draft);
    this.refresh();
    return partner;
  }

  async change(id: string, changes: Partial<PartnerDraft>): Promise<Partner> {
    const partner = await this.repository.change(id, changes);
    this.refresh();
    return partner;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  rateCards(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<RateCard> | undefined> {
    return this.rateCardsLoader.list(request);
  }

  rateCard(id: () => string | undefined): ResourceRef<RateCard | undefined> {
    return this.rateCardsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `add-a-payment-provider`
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
        kind: `treasury/payment-providers/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/treasury/payment-providers/${page}`;
  }
}
