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
  SYNC_RUN_DIRECTION_OPTIONS,
  SyncRun,
} from '@marketplace/entities/sync-run/model';
import {
  SyncRunLabel,
  SyncRunTitlePipe,
} from '@marketplace/entities/sync-run/ui';
import { ProvisioningRunsPageItem } from '../provisioning-runs-page-item/provisioning-runs-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'identity-provisioning-runs-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    ProvisioningRunsPageItem,
    SortHeader,
    SortedBy,
    SyncRunLabel,
    SyncRunTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './provisioning-runs-page-table.html',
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
export class ProvisioningRunsPageTable {
  readonly items = input.required<readonly SyncRun[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly directionOptions = SYNC_RUN_DIRECTION_OPTIONS;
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
