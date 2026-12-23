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
  METRIC_GROUP_OPTIONS,
  Metric,
} from '@marketplace/entities/metric/model';
import { MetricTitlePipe } from '@marketplace/entities/metric/ui';
import { BehaviorSignalsPageItem } from '../behavior-signals-page-item/behavior-signals-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'personalization-behavior-signals-page-table',
  imports: [
    BehaviorSignalsPageItem,
    Checkbox,
    ChoicePipe,
    DatePipe,
    MetricTitlePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './behavior-signals-page-table.html',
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
export class BehaviorSignalsPageTable {
  readonly items = input.required<readonly Metric[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly groupOptions = METRIC_GROUP_OPTIONS;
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
