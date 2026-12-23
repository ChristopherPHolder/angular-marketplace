import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  StockMovement,
} from '@marketplace/entities/stock-movement/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** Stock movements in the order of when, month by month. */
@Component({
  selector: 'entity-stock-movement-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, StockMovementTitlePipe, TextPipe],
  templateUrl: './stock-movement-timeline.html',
  styleUrl: './stock-movement-timeline.scss',
})
export class StockMovementTimeline {
  readonly stockMovements = input.required<readonly StockMovement[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.stockMovements()
      .filter((one) => one.movedAt)
      .sort((a, b) => (a.movedAt ?? '').localeCompare(b.movedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, StockMovement[]>();
    for (const one of dated) {
      const month = (one.movedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly STOCK_MOVEMENT_KIND_OPTIONS = STOCK_MOVEMENT_KIND_OPTIONS;
}
