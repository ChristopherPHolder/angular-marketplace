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
  COLLECTION_KIND_OPTIONS,
  Collection,
} from '@marketplace/entities/collection/model';
import {
  CollectionLabel,
  CollectionTitlePipe,
} from '@marketplace/entities/collection/ui';
import { OrderListsPageItem } from '../order-lists-page-item/order-lists-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'business-order-lists-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    CollectionLabel,
    CollectionTitlePipe,
    DatePipe,
    NumberPipe,
    OrderListsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './order-lists-page-table.html',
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
export class OrderListsPageTable {
  readonly items = input.required<readonly Collection[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = COLLECTION_KIND_OPTIONS;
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
