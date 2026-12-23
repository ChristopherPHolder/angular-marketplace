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
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SourceConnection,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionLabel,
  SourceConnectionTitlePipe,
} from '@marketplace/entities/source-connection/ui';
import { LedgerSyncRecordsPageItem } from '../ledger-sync-records-page-item/ledger-sync-records-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'integrations-ledger-sync-records-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    LedgerSyncRecordsPageItem,
    NumberPipe,
    SortHeader,
    SortedBy,
    SourceConnectionLabel,
    SourceConnectionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './ledger-sync-records-page-table.html',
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
export class LedgerSyncRecordsPageTable {
  readonly items = input.required<readonly SourceConnection[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly scheduleOptions = SOURCE_CONNECTION_SCHEDULE_OPTIONS;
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
