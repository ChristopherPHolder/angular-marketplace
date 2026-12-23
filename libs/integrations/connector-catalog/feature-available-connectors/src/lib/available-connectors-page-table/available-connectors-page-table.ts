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
import { APP_CATEGORY_OPTIONS, App } from '@marketplace/entities/app/model';
import { AppLabel, AppTitlePipe } from '@marketplace/entities/app/ui';
import { AvailableConnectorsPageItem } from '../available-connectors-page-item/available-connectors-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'integrations-available-connectors-page-table',
  imports: [
    AppLabel,
    AppTitlePipe,
    AvailableConnectorsPageItem,
    Checkbox,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './available-connectors-page-table.html',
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
export class AvailableConnectorsPageTable {
  readonly items = input.required<readonly App[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly categoryOptions = APP_CATEGORY_OPTIONS;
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
