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
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import {
  Invoice,
  InvoiceDraft,
  InvoiceStatus,
  nextInvoiceStatuses,
} from '@marketplace/entities/invoice/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<InvoiceStatus>[] = [
  { value: 'paid', label: 'Mark as paid' },
  { value: 'overdue', label: 'Mark as overdue' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Money others still owe. */
@Service()
export class ReceivablesStore {
  private readonly invoicesLoader = inject(InvoiceLoader);
  private readonly repository = inject(InvoiceRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Invoices, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Invoice> | undefined> {
    const found = this.invoicesLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('sale.settled')();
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
