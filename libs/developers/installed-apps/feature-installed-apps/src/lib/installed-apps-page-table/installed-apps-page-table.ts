import { Component, computed, input, model } from '@angular/core';
import {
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
import { InstalledApp } from '@marketplace/entities/installed-app/model';
import {
  InstalledAppLabel,
  InstalledAppTitlePipe,
} from '@marketplace/entities/installed-app/ui';
import { InstalledAppsPageItem } from '../installed-apps-page-item/installed-apps-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'developers-installed-apps-page-table',
  imports: [
    Checkbox,
    DatePipe,
    InstalledAppLabel,
    InstalledAppTitlePipe,
    InstalledAppsPageItem,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './installed-apps-page-table.html',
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
export class InstalledAppsPageTable {
  readonly items = input.required<readonly InstalledApp[]>();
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
