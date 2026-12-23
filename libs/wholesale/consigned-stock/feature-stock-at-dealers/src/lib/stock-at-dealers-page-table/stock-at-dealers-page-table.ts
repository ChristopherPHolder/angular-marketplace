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
import { Consignment } from '@marketplace/entities/consignment/model';
import {
  ConsignmentLabel,
  ConsignmentTitlePipe,
} from '@marketplace/entities/consignment/ui';
import { StockAtDealersPageItem } from '../stock-at-dealers-page-item/stock-at-dealers-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'wholesale-stock-at-dealers-page-table',
  imports: [
    Checkbox,
    ConsignmentLabel,
    ConsignmentTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    StockAtDealersPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './stock-at-dealers-page-table.html',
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
export class StockAtDealersPageTable {
  readonly items = input.required<readonly Consignment[]>();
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
