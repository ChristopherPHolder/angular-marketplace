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
  TRAINING_TOPIC_OPTIONS,
  Training,
} from '@marketplace/entities/training/model';
import {
  TrainingLabel,
  TrainingTitlePipe,
} from '@marketplace/entities/training/ui';
import { CoursesPageItem } from '../courses-page-item/courses-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'staff-courses-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    CoursesPageItem,
    DatePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    TrainingLabel,
    TrainingTitlePipe,
  ],
  templateUrl: './courses-page-table.html',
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
export class CoursesPageTable {
  readonly items = input.required<readonly Training[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly topicOptions = TRAINING_TOPIC_OPTIONS;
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
