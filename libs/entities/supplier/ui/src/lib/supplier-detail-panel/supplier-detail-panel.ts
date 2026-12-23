import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';

import { SupplierTitlePipe } from '../supplier-title-pipe';

/** Everything about one supplier beside a list, in groups that fold. */
@Component({
  selector: 'entity-supplier-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, SupplierTitlePipe, TextPipe],
  templateUrl: './supplier-detail-panel.html',
  styleUrl: './supplier-detail-panel.scss',
})
export class SupplierDetailPanel {
  readonly supplier = input.required<Supplier>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.supplier().id);
    this.copied.set(true);
  }
}
