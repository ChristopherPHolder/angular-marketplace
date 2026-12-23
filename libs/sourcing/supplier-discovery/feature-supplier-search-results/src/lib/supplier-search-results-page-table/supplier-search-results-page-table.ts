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
import { Supplier } from '@marketplace/entities/supplier/model';
import {
  SupplierLabel,
  SupplierTitlePipe,
} from '@marketplace/entities/supplier/ui';
import { SupplierSearchResultsPageItem } from '../supplier-search-results-page-item/supplier-search-results-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'sourcing-supplier-search-results-page-table',
  imports: [
    Checkbox,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    SupplierLabel,
    SupplierSearchResultsPageItem,
    SupplierTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './supplier-search-results-page-table.html',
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
export class SupplierSearchResultsPageTable {
  readonly items = input.required<readonly Supplier[]>();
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
