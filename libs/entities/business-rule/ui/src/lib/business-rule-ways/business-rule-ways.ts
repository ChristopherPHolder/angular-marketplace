import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { BusinessRule } from '@marketplace/entities/business-rule/model';

import { BusinessRuleBoard } from '../business-rule-board/business-rule-board';
import { BusinessRuleMonth } from '../business-rule-month/business-rule-month';
import { BusinessRuleTimeline } from '../business-rule-timeline/business-rule-timeline';
import { BusinessRuleComparison } from '../business-rule-comparison/business-rule-comparison';
import { BusinessRuleBreakdown } from '../business-rule-breakdown/business-rule-breakdown';
import { BusinessRuleFigures } from '../business-rule-figures/business-rule-figures';
import { BusinessRuleListSheet } from '../business-rule-list-sheet/business-rule-list-sheet';
import { BusinessRuleBulk } from '../business-rule-bulk/business-rule-bulk';

/** The rules of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-business-rule-ways',
  imports: [
    BusinessRuleBoard,
    BusinessRuleBreakdown,
    BusinessRuleBulk,
    BusinessRuleComparison,
    BusinessRuleFigures,
    BusinessRuleListSheet,
    BusinessRuleMonth,
    BusinessRuleTimeline,
    TextPipe,
  ],
  templateUrl: './business-rule-ways.html',
  styleUrl: './business-rule-ways.scss',
})
export class BusinessRuleWays {
  readonly businessRules = input.required<readonly BusinessRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: BusinessRule['status'];
  }>();

  protected readonly way = signal('list');
}
