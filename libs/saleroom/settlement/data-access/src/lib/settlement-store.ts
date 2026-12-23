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
import { InvoiceLoader } from '@marketplace/entities/invoice/data-access';
import { Invoice } from '@marketplace/entities/invoice/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';

/** After the hammer. */
@Service()
export class SettlementStore {
  private readonly lotsLoader = inject(LotLoader);
  private readonly invoicesLoader = inject(InvoiceLoader);
  private readonly repository = inject(LotRepository);
  private readonly notifications = inject(Notifications);
  private readonly lotsStore = inject(LotsStore);
  private readonly version = signal(0);

  /** Lots, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Lot> | undefined> {
    const found = this.lotsLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('lot.sold')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Lot | undefined> {
    return this.lotsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: LotDraft): Promise<Lot> {
    const lot = await this.repository.create(draft);
    this.refresh();
    return lot;
  }

  async change(id: string, changes: Partial<LotDraft>): Promise<Lot> {
    const lot = await this.repository.change(id, changes);
    this.refresh();
    return lot;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.lotsStore.refresh();
  }

  invoices(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Invoice> | undefined> {
    return this.invoicesLoader.list(request);
  }

  invoice(id: () => string | undefined): ResourceRef<Invoice | undefined> {
    return this.invoicesLoader.one(id);
  }
}
