import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';

import { PriceListTitlePipe } from '../price-list-title-pipe';

/** Everything about one price list beside a list, in groups that fold. */
@Component({
  selector: 'entity-price-list-detail-panel',
  imports: [DatePipe, NumberPipe, PriceListTitlePipe, TextPipe],
  templateUrl: './price-list-detail-panel.html',
  styleUrl: './price-list-detail-panel.scss',
})
export class PriceListDetailPanel {
  readonly priceList = input.required<PriceList>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.priceList().id);
    this.copied.set(true);
  }
}
