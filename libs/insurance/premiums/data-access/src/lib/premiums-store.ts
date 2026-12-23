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
import { CoverLoader } from '@marketplace/entities/cover/data-access';
import { Cover } from '@marketplace/entities/cover/model';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import {
  Payment,
  PaymentDraft,
  PaymentStatus,
  nextPaymentStatuses,
} from '@marketplace/entities/payment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PaymentStatus>[] = [
  { value: 'paid', label: 'Mark as paid' },
  { value: 'failed', label: 'undefined' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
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

/** What holders owe and have paid. */
@Service()
export class PremiumsStore {
  private readonly paymentsLoader = inject(PaymentLoader);
  private readonly coversLoader = inject(CoverLoader);
  private readonly repository = inject(PaymentRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Payments, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payment> | undefined> {
    const found = this.paymentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Payment | undefined> {
    return this.paymentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'pending' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(payment: Payment): readonly NextStep<PaymentStatus>[] {
    const next = nextPaymentStatuses(payment);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(payment: Payment, status: PaymentStatus): Promise<Payment> {
    const moved = await this.repository.change(payment.id, { status });
    this.refresh();
    return moved;
  }

  async pay(draft: PaymentDraft): Promise<Payment> {
    const payment = await this.repository.create(draft);
    this.refresh();
    return payment;
  }

  async change(id: string, changes: Partial<PaymentDraft>): Promise<Payment> {
    const payment = await this.repository.change(id, changes);
    this.refresh();
    return payment;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  covers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Cover> | undefined> {
    return this.coversLoader.list(request);
  }

  cover(id: () => string | undefined): ResourceRef<Cover | undefined> {
    return this.coversLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `charge-a-premium`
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
        kind: `insurance/premiums/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
