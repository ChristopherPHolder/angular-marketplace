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
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import {
  Claim,
  ClaimDraft,
  ClaimStatus,
  nextClaimStatuses,
} from '@marketplace/entities/claim/model';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';
import { Payment } from '@marketplace/entities/payment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ClaimStatus>[] = [
  { value: 'decided', label: 'Decide' },
  { value: 'withdrawn', label: 'Withdraw', isFinal: true },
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

/** Card payments taken back. */
@Service()
export class ChargebacksStore {
  private readonly claimsLoader = inject(ClaimLoader);
  private readonly paymentsLoader = inject(PaymentLoader);
  private readonly repository = inject(ClaimRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Claims, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    const found = this.claimsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(claim: Claim): readonly NextStep<ClaimStatus>[] {
    const next = nextClaimStatuses(claim);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(claim: Claim, status: ClaimStatus): Promise<Claim> {
    const moved = await this.repository.change(claim.id, { status });
    this.refresh();
    return moved;
  }

  async open(draft: ClaimDraft): Promise<Claim> {
    const claim = await this.repository.create(draft);
    this.refresh();
    return claim;
  }

  async change(id: string, changes: Partial<ClaimDraft>): Promise<Claim> {
    const claim = await this.repository.change(id, changes);
    this.refresh();
    return claim;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  payments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payment> | undefined> {
    return this.paymentsLoader.list(request);
  }

  payment(id: () => string | undefined): ResourceRef<Payment | undefined> {
    return this.paymentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `answer-a-chargeback`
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
        kind: `treasury/chargebacks/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
