import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  MoneyPipe,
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
  APPROVAL_RULE_SUBJECT_OPTIONS,
  ApprovalRule,
} from '@marketplace/entities/approval-rule/model';
import { ApprovalRuleLabel } from '@marketplace/entities/approval-rule/ui';
import { DelegationsPageItem } from '../delegations-page-item/delegations-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'organization-delegations-page-table',
  imports: [
    ApprovalRuleLabel,
    ChoicePipe,
    DelegationsPageItem,
    MoneyPipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './delegations-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class DelegationsPageTable {
  readonly items = input.required<readonly ApprovalRule[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly subjectOptions = APPROVAL_RULE_SUBJECT_OPTIONS;
}
