import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** Everything about one supplier price beside a list, in groups that fold. */
@Component({
  selector: 'entity-supplier-price-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, SupplierPriceTitlePipe, TextPipe],
  templateUrl: './supplier-price-detail-panel.html',
  styleUrl: './supplier-price-detail-panel.scss',
})
export class SupplierPriceDetailPanel {
  readonly supplierPrice = input.required<SupplierPrice>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.supplierPrice().id);
    this.copied.set(true);
  }
}
