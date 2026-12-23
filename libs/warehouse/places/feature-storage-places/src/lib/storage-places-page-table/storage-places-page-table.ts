import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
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
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
} from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceLabel,
  StoragePlaceTitlePipe,
} from '@marketplace/entities/storage-place/ui';
import { StoragePlacesPageItem } from '../storage-places-page-item/storage-places-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'warehouse-storage-places-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    StoragePlaceLabel,
    StoragePlaceTitlePipe,
    StoragePlacesPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './storage-places-page-table.html',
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
export class StoragePlacesPageTable {
  readonly items = input.required<readonly StoragePlace[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly zoneOptions = STORAGE_PLACE_ZONE_OPTIONS;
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
