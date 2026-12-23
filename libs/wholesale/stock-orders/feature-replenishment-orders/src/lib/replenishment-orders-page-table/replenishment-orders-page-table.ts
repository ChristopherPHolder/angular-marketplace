import { Component, computed, input, model } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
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
import { StockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemLabel,
  StockItemTitlePipe,
} from '@marketplace/entities/stock-item/ui';
import { ReplenishmentOrdersPageItem } from '../replenishment-orders-page-item/replenishment-orders-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'wholesale-replenishment-orders-page-table',
  imports: [
    Checkbox,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    ReplenishmentOrdersPageItem,
    SortHeader,
    SortedBy,
    StockItemLabel,
    StockItemTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './replenishment-orders-page-table.html',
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
export class ReplenishmentOrdersPageTable {
  readonly items = input.required<readonly StockItem[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');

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
