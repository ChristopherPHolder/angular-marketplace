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
import { Notifications } from '@marketplace/core/notifications/util';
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
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';
import { Supplier } from '@marketplace/entities/supplier/model';
import { LedgerStore } from '@marketplace/finance/ledger/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<InvoiceStatus>[] = [
  { value: 'paid', label: 'Mark as paid' },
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

/** What the company owes. */
@Service()
export class PayablesStore {
  private readonly invoicesLoader = inject(InvoiceLoader);
  private readonly suppliersLoader = inject(SupplierLoader);
  private readonly repository = inject(InvoiceRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly ledger = inject(LedgerStore);
  private readonly version = signal(0);

  /** Invoices, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Invoice> | undefined> {
    const found = this.invoicesLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('bill.checked')();
    });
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.ledger.refresh();
  }

  suppliers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Supplier> | undefined> {
    return this.suppliersLoader.list(request);
  }

  supplier(id: () => string | undefined): ResourceRef<Supplier | undefined> {
    return this.suppliersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `pay-bills`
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
        kind: `finance/payables/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
