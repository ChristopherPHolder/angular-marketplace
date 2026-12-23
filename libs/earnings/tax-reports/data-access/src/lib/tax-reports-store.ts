import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { StatementsStore } from '@marketplace/earnings/statements/data-access';
import {
  InvoiceLoader,
  InvoiceRepository,
} from '@marketplace/entities/invoice/data-access';
import { Invoice, InvoiceDraft } from '@marketplace/entities/invoice/model';

/** What the tax office needs. */
@Service()
export class TaxReportsStore {
  private readonly invoicesLoader = inject(InvoiceLoader);
  private readonly repository = inject(InvoiceRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly statements = inject(StatementsStore);
  private readonly version = signal(0);

  /** Invoices, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Invoice> | undefined> {
    const found = this.invoicesLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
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
    this.statements.refresh();
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/earnings/tax-reports/${page}`;
  }
}
