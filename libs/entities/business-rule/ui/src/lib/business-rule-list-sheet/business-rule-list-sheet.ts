import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_AREA_OPTIONS,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';

import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** All rules as one table for paper, with sums below. */
@Component({
  selector: 'entity-business-rule-list-sheet',
  imports: [BusinessRuleTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './business-rule-list-sheet.html',
  styleUrl: './business-rule-list-sheet.scss',
})
export class BusinessRuleListSheet {
  readonly businessRules = input.required<readonly BusinessRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.businessRules();
    return {
      priority: all.reduce((total, one) => total + (one.priority ?? 0), 0),
      matches: all.reduce((total, one) => total + (one.matches ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUSINESS_RULE_AREA_OPTIONS = BUSINESS_RULE_AREA_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
