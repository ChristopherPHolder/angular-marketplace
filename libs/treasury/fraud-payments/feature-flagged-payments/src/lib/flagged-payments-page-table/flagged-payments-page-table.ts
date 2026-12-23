import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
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
  ABUSE_REPORT_REASON_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportLabel,
  AbuseReportTitlePipe,
} from '@marketplace/entities/abuse-report/ui';
import { FlaggedPaymentsPageItem } from '../flagged-payments-page-item/flagged-payments-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'treasury-flagged-payments-page-table',
  imports: [
    AbuseReportLabel,
    AbuseReportTitlePipe,
    Checkbox,
    ChoicePipe,
    DatePipe,
    FlaggedPaymentsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './flagged-payments-page-table.html',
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
export class FlaggedPaymentsPageTable {
  readonly items = input.required<readonly AbuseReport[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly reasonOptions = ABUSE_REPORT_REASON_OPTIONS;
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
