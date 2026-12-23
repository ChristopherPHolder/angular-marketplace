import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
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
import { PayoutLoader } from '@marketplace/entities/payout/data-access';
import { Payout } from '@marketplace/entities/payout/model';
import { OrderAdminStore } from '@marketplace/operations/order-admin/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PaymentStatus>[] = [
  { value: 'paid', label: 'Mark as paid' },
  { value: 'refunded', label: 'Pay it back', isFinal: true },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Looking into payments. */
@Service()
export class PaymentAdminStore {
  private readonly paymentsLoader = inject(PaymentLoader);
  private readonly payoutsLoader = inject(PayoutLoader);
  private readonly repository = inject(PaymentRepository);
  private readonly notifications = inject(Notifications);
  private readonly orderAdmin = inject(OrderAdminStore);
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
    if (status === 'paid') {
      this.notifications.push({
        topic: 'payout.sent',
        text: 'Payment {what} went out',
        values: { what: moved.reference },
        tone: 'success',
      });
    }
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.orderAdmin.refresh();
  }

  payouts(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payout> | undefined> {
    return this.payoutsLoader.list(request);
  }

  payout(id: () => string | undefined): ResourceRef<Payout | undefined> {
    return this.payoutsLoader.one(id);
  }
}
