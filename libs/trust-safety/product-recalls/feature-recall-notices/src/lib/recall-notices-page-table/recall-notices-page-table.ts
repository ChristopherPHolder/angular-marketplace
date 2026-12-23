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
  RECALL_RISK_OPTIONS,
  Recall,
} from '@marketplace/entities/recall/model';
import { RecallLabel, RecallTitlePipe } from '@marketplace/entities/recall/ui';
import { RecallNoticesPageItem } from '../recall-notices-page-item/recall-notices-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'trust-safety-recall-notices-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    RecallLabel,
    RecallNoticesPageItem,
    RecallTitlePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './recall-notices-page-table.html',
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
export class RecallNoticesPageTable {
  readonly items = input.required<readonly Recall[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly riskOptions = RECALL_RISK_OPTIONS;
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
