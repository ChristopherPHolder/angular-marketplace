import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import { InvoiceLoader } from '@marketplace/entities/invoice/data-access';

/** After the hammer. */
@Service()
export class SettlementStore extends KindStore<Lot, LotDraft> {
  protected readonly domain = 'saleroom/settlement';
  protected readonly loader = inject(LotLoader);
  protected readonly repository = inject(LotRepository);
  protected override readonly hears = ['lot.sold'];
  protected override readonly leavesTracesIn = [inject(LotsStore)];
  readonly invoices = moreOf(InvoiceLoader);
  readonly invoice = oneOf(InvoiceLoader);
}
