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
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';
import { Certificate } from '@marketplace/entities/certificate/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import {
  Seller,
  SellerDraft,
  SellerStatus,
  nextSellerStatuses,
} from '@marketplace/entities/seller/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SellerStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'blocked', label: 'Block', isFinal: true },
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

/** Proof that professional sellers are who they say. */
@Service()
export class TraderChecksStore {
  private readonly sellersLoader = inject(SellerLoader);
  private readonly certificatesLoader = inject(CertificateLoader);
  private readonly repository = inject(SellerRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Sellers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
    const found = this.sellersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return this.sellersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'pending' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(seller: Seller): readonly NextStep<SellerStatus>[] {
    const next = nextSellerStatuses(seller);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(seller: Seller, status: SellerStatus): Promise<Seller> {
    const moved = await this.repository.change(seller.id, { status });
    this.refresh();
    return moved;
  }

  async apply(draft: SellerDraft): Promise<Seller> {
    const seller = await this.repository.create(draft);
    this.refresh();
    return seller;
  }

  async change(id: string, changes: Partial<SellerDraft>): Promise<Seller> {
    const seller = await this.repository.change(id, changes);
    this.refresh();
    return seller;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  certificates(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Certificate> | undefined> {
    return this.certificatesLoader.list(request);
  }

  certificate(
    id: () => string | undefined,
  ): ResourceRef<Certificate | undefined> {
    return this.certificatesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `request-trader-details`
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
        kind: `trust-safety/trader-checks/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
