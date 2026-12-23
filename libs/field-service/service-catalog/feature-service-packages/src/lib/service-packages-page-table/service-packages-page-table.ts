import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  MoneyPipe,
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
import { PLAN_PERIOD_OPTIONS, Plan } from '@marketplace/entities/plan/model';
import { PlanLabel, PlanTitlePipe } from '@marketplace/entities/plan/ui';
import { ServicePackagesPageItem } from '../service-packages-page-item/service-packages-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'field-service-service-packages-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    MoneyPipe,
    NumberPipe,
    PlanLabel,
    PlanTitlePipe,
    ServicePackagesPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './service-packages-page-table.html',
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
export class ServicePackagesPageTable {
  readonly items = input.required<readonly Plan[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly periodOptions = PLAN_PERIOD_OPTIONS;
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
