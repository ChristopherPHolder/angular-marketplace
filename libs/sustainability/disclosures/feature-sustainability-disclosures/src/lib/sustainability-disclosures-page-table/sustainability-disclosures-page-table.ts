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
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';
import { ReportLabel, ReportTitlePipe } from '@marketplace/entities/report/ui';
import { SustainabilityDisclosuresPageItem } from '../sustainability-disclosures-page-item/sustainability-disclosures-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'sustainability-sustainability-disclosures-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    ReportLabel,
    ReportTitlePipe,
    SortHeader,
    SortedBy,
    SustainabilityDisclosuresPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './sustainability-disclosures-page-table.html',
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
export class SustainabilityDisclosuresPageTable {
  readonly items = input.required<readonly Report[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly topicOptions = REPORT_TOPIC_OPTIONS;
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
