import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_AREA_OPTIONS,
  BUSINESS_RULE_STATUSES,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** Rules in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-business-rule-board',
  imports: [BusinessRuleTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './business-rule-board.html',
  styleUrl: './business-rule-board.scss',
})
export class BusinessRuleBoard {
  readonly businessRules = input.required<readonly BusinessRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    BUSINESS_RULE_STATUSES.map((status) => {
      const all = this.businessRules().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.priority ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUSINESS_RULE_AREA_OPTIONS = BUSINESS_RULE_AREA_OPTIONS;
}
