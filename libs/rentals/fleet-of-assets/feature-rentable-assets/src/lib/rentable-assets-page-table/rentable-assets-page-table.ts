import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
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
import { ASSET_KIND_OPTIONS, Asset } from '@marketplace/entities/asset/model';
import { AssetLabel, AssetTitlePipe } from '@marketplace/entities/asset/ui';
import { RentableAssetsPageItem } from '../rentable-assets-page-item/rentable-assets-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'rentals-rentable-assets-page-table',
  imports: [
    AssetLabel,
    AssetTitlePipe,
    Checkbox,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    RentableAssetsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './rentable-assets-page-table.html',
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
export class RentableAssetsPageTable {
  readonly items = input.required<readonly Asset[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = ASSET_KIND_OPTIONS;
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
