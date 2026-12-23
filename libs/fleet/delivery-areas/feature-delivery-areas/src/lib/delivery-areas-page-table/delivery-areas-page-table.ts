import { Component, computed, input, model } from '@angular/core';
import {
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
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaLabel,
  DeliveryAreaTitlePipe,
} from '@marketplace/entities/delivery-area/ui';
import { DeliveryAreasPageItem } from '../delivery-areas-page-item/delivery-areas-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'fleet-delivery-areas-page-table',
  imports: [
    Checkbox,
    DeliveryAreaLabel,
    DeliveryAreaTitlePipe,
    DeliveryAreasPageItem,
    MoneyPipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './delivery-areas-page-table.html',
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
export class DeliveryAreasPageTable {
  readonly items = input.required<readonly DeliveryArea[]>();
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
