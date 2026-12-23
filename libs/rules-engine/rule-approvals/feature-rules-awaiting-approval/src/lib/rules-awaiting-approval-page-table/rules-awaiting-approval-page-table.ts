import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  BUSINESS_RULE_AREA_OPTIONS,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';
import { BusinessRuleLabel } from '@marketplace/entities/business-rule/ui';
import { RulesAwaitingApprovalPageItem } from '../rules-awaiting-approval-page-item/rules-awaiting-approval-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'rules-engine-rules-awaiting-approval-page-table',
  imports: [
    BusinessRuleLabel,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    RulesAwaitingApprovalPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './rules-awaiting-approval-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class RulesAwaitingApprovalPageTable {
  readonly items = input.required<readonly BusinessRule[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly areaOptions = BUSINESS_RULE_AREA_OPTIONS;
}
