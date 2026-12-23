import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  selectionState,
  toggle,
  toggleAll,
} from '@marketplace/core/tables/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  StockMovement,
} from '@marketplace/entities/stock-movement/model';
import {
  StockMovementLabel,
  StockMovementTitlePipe,
} from '@marketplace/entities/stock-movement/ui';
import { StockMovementsPageItem } from '../stock-movements-page-item/stock-movements-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'warehouse-stock-movements-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    StockMovementLabel,
    StockMovementTitlePipe,
    StockMovementsPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './stock-movements-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
    ds-checkbox {
      display: inline-flex;
    }
  `,
})
export class StockMovementsPageTable {
  readonly items = input.required<readonly StockMovement[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = STOCK_MOVEMENT_KIND_OPTIONS;
  readonly chosen = model<Selection>(NOTHING_SELECTED);

  private readonly ids = computed(() => this.items().map(({ id }) => id));
  protected readonly state = computed(() =>
    selectionState(this.chosen(), this.ids()),
  );

  protected choose(id: string): void {
    this.chosen.update((chosen) => toggle(chosen, id));
  }

  protected chooseAll(): void {
    this.chosen.update((chosen) => toggleAll(chosen, this.ids()));
  }
}
