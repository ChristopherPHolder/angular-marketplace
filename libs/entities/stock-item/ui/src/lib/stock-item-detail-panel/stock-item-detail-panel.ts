import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';

import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** Everything about one stock item beside a list, in groups that fold. */
@Component({
  selector: 'entity-stock-item-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, StockItemTitlePipe, TextPipe],
  templateUrl: './stock-item-detail-panel.html',
  styleUrl: './stock-item-detail-panel.scss',
})
export class StockItemDetailPanel {
  readonly stockItem = input.required<StockItem>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.stockItem().id);
    this.copied.set(true);
  }
}
