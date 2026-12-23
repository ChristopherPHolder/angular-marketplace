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
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Money to give away. */
@Service()
export class GiftCardsStore {
  private readonly paymentsLoader = inject(PaymentLoader);
  private readonly repository = inject(PaymentRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly paymentsStore = inject(PaymentsStore);
  private readonly version = signal(0);

  /** Payments, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payment> | undefined> {
    const found = this.paymentsLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.paymentsStore.refresh();
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `buy-a-gift-card`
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
        kind: `purchase/gift-cards/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
