import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { InvoiceRepository } from '@marketplace/entities/invoice/data-access';
import {
  Invoice,
  InvoiceDraft,
  canInvoiceBecome,
  selectInvoices,
} from '@marketplace/entities/invoice/model';
import { invoiceMother } from './invoice.mother';

/**
 * Keeps invoices in memory and really lists, finds and changes them.
 * Tell it what there is with `setInvoices()`.
 */
@Service({ autoProvided: false })
export class InvoiceRepositoryFake
  implements Pick<InvoiceRepository, keyof InvoiceRepository>
{
  private items: readonly Invoice[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setInvoices(items: readonly Invoice[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getInvoices(): readonly Invoice[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Invoice>> {
    this.check();
    return selectInvoices(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Invoice[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Invoice> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no invoice ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: InvoiceDraft): Promise<Invoice> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = invoiceMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<InvoiceDraft>): Promise<Invoice> {
    const before = await this.get(id);
    if (changes.status && !canInvoiceBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideInvoiceRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    InvoiceRepositoryFake,
    { provide: InvoiceRepository, useExisting: InvoiceRepositoryFake },
  ]);
}
