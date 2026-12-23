import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';

/** What a seller has in their account. */
@Service()
export class BalanceStore {
  private readonly paymentsLoader = inject(PaymentLoader);
  private readonly repository = inject(PaymentRepository);
  private readonly version = signal(0);

  /** Payments, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payment> | undefined> {
    const found = this.paymentsLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
