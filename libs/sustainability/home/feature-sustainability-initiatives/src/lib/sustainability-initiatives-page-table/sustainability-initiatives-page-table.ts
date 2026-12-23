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
import { Goal } from '@marketplace/entities/goal/model';
import { GoalLabel, GoalTitlePipe } from '@marketplace/entities/goal/ui';
import { SustainabilityInitiativesPageItem } from '../sustainability-initiatives-page-item/sustainability-initiatives-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'sustainability-sustainability-initiatives-page-table',
  imports: [
    Checkbox,
    DatePipe,
    GoalLabel,
    GoalTitlePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    SustainabilityInitiativesPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './sustainability-initiatives-page-table.html',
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
export class SustainabilityInitiativesPageTable {
  readonly items = input.required<readonly Goal[]>();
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
