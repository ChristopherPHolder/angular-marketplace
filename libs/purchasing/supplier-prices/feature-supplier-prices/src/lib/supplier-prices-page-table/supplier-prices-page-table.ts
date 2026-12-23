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
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceLabel,
  SupplierPriceTitlePipe,
} from '@marketplace/entities/supplier-price/ui';
import { SupplierPricesPageItem } from '../supplier-prices-page-item/supplier-prices-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'purchasing-supplier-prices-page-table',
  imports: [
    Checkbox,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    SupplierPriceLabel,
    SupplierPriceTitlePipe,
    SupplierPricesPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './supplier-prices-page-table.html',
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
export class SupplierPricesPageTable {
  readonly items = input.required<readonly SupplierPrice[]>();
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
