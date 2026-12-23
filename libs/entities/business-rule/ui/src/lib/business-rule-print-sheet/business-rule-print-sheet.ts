import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_AREA_OPTIONS,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';

import { BusinessRuleLabel } from '../business-rule-label/business-rule-label';
import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** One rule on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-business-rule-print-sheet',
  imports: [
    BusinessRuleLabel,
    BusinessRuleTitlePipe,
    DatePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './business-rule-print-sheet.html',
  styleUrl: './business-rule-print-sheet.scss',
})
export class BusinessRulePrintSheet {
  readonly businessRule = input.required<BusinessRule>();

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
