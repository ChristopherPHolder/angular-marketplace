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
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import {
  Invoice,
  InvoiceDraft,
  InvoiceStatus,
  nextInvoiceStatuses,
} from '@marketplace/entities/invoice/model';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';
import { Payment } from '@marketplace/entities/payment/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<InvoiceStatus>[] = [
  { value: 'paid', label: 'Mark as paid' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
  { value: 'open', label: 'Open again' },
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

/** Getting paid for visits. */
@Service()
export class VisitPaymentsStore {
  private readonly invoicesLoader = inject(InvoiceLoader);
  private readonly paymentsLoader = inject(PaymentLoader);
  private readonly repository = inject(InvoiceRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Invoices, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Invoice> | undefined> {
    const found = this.invoicesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Invoice | undefined> {
    return this.invoicesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(invoice: Invoice): readonly NextStep<InvoiceStatus>[] {
    const next = nextInvoiceStatuses(invoice);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(invoice: Invoice, status: InvoiceStatus): Promise<Invoice> {
    const moved = await this.repository.change(invoice.id, { status });
    this.refresh();
    return moved;
  }

  async issue(draft: InvoiceDraft): Promise<Invoice> {
    const invoice = await this.repository.create(draft);
    this.refresh();
    return invoice;
  }

  async change(id: string, changes: Partial<InvoiceDraft>): Promise<Invoice> {
    const invoice = await this.repository.change(id, changes);
    this.refresh();
    return invoice;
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
   * @param what the form, such as `take-payment-on-site`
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
        kind: `field-service/visit-payments/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
