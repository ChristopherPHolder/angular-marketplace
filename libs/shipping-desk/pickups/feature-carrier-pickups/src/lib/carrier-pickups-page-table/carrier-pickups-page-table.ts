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
import { TASK_KIND_OPTIONS, Task } from '@marketplace/entities/task/model';
import { TaskLabel, TaskTitlePipe } from '@marketplace/entities/task/ui';
import { CarrierPickupsPageItem } from '../carrier-pickups-page-item/carrier-pickups-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'shipping-desk-carrier-pickups-page-table',
  imports: [
    CarrierPickupsPageItem,
    Checkbox,
    ChoicePipe,
    DatePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TaskLabel,
    TaskTitlePipe,
    TextPipe,
  ],
  templateUrl: './carrier-pickups-page-table.html',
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
export class CarrierPickupsPageTable {
  readonly items = input.required<readonly Task[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = TASK_KIND_OPTIONS;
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
