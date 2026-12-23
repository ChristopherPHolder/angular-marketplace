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
import { RuleTemplatesPageItem } from '../rule-templates-page-item/rule-templates-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'rules-engine-rule-templates-page-table',
  imports: [
    BusinessRuleLabel,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    RuleTemplatesPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './rule-templates-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class RuleTemplatesPageTable {
  readonly items = input.required<readonly BusinessRule[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly areaOptions = BUSINESS_RULE_AREA_OPTIONS;
}
