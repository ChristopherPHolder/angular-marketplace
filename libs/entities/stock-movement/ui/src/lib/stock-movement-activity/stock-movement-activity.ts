import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { StockMovement } from '@marketplace/entities/stock-movement/model';

import { StockMovementTitlePipe } from '../stock-movement-title-pipe';

/** What happened to one stock movement and what is still ahead, from its dates. */
@Component({
  selector: 'entity-stock-movement-activity',
  imports: [DatePipe, NumberPipe, StockMovementTitlePipe, TextPipe],
  templateUrl: './stock-movement-activity.html',
  styleUrl: './stock-movement-activity.scss',
})
export class StockMovementActivity {
  readonly stockMovement = input.required<StockMovement>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'When', at: this.stockMovement().movedAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
