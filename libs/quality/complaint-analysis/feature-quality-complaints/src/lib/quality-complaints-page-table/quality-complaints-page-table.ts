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
import { CASE_TOPIC_OPTIONS, Case } from '@marketplace/entities/case/model';
import { CaseLabel, CaseTitlePipe } from '@marketplace/entities/case/ui';
import { QualityComplaintsPageItem } from '../quality-complaints-page-item/quality-complaints-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'quality-quality-complaints-page-table',
  imports: [
    CaseLabel,
    CaseTitlePipe,
    Checkbox,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    QualityComplaintsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './quality-complaints-page-table.html',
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
export class QualityComplaintsPageTable {
  readonly items = input.required<readonly Case[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly topicOptions = CASE_TOPIC_OPTIONS;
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
