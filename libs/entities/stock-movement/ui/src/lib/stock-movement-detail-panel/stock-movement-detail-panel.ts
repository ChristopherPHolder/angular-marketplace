import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  StockMovement,
} from '@marketplace/entities/stock-movement/model';

import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** Everything about one stock movement beside a list, in groups that fold. */
@Component({
  selector: 'entity-stock-movement-detail-panel',
  imports: [DatePipe, NumberPipe, StockMovementTitlePipe, TextPipe],
  templateUrl: './stock-movement-detail-panel.html',
  styleUrl: './stock-movement-detail-panel.scss',
})
export class StockMovementDetailPanel {
  readonly stockMovement = input.required<StockMovement>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly STOCK_MOVEMENT_KIND_OPTIONS = STOCK_MOVEMENT_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.stockMovement().id);
    this.copied.set(true);
  }
}
