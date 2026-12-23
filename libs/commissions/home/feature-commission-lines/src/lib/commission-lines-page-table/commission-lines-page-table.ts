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
  BUSINESS_RULE_AREA_OPTIONS,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLabel,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import { CommissionLinesPageItem } from '../commission-lines-page-item/commission-lines-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'commissions-commission-lines-page-table',
  imports: [
    BusinessRuleLabel,
    BusinessRuleTitlePipe,
    Checkbox,
    ChoicePipe,
    CommissionLinesPageItem,
    DatePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './commission-lines-page-table.html',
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
export class CommissionLinesPageTable {
  readonly items = input.required<readonly BusinessRule[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly areaOptions = BUSINESS_RULE_AREA_OPTIONS;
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
