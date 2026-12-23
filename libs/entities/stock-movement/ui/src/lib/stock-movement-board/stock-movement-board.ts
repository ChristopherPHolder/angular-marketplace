import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  STOCK_MOVEMENT_STATUSES,
  StockMovement,
} from '@marketplace/entities/stock-movement/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** Stock movements in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-stock-movement-board',
  imports: [DatePipe, MarketLink, NumberPipe, StockMovementTitlePipe, TextPipe],
  templateUrl: './stock-movement-board.html',
  styleUrl: './stock-movement-board.scss',
})
export class StockMovementBoard {
  readonly stockMovements = input.required<readonly StockMovement[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    STOCK_MOVEMENT_STATUSES.map((status) => {
      const all = this.stockMovements().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.quantity ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly STOCK_MOVEMENT_KIND_OPTIONS = STOCK_MOVEMENT_KIND_OPTIONS;
}
