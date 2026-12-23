import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_AREA_OPTIONS,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** Rules in the order of valid from, month by month. */
@Component({
  selector: 'entity-business-rule-timeline',
  imports: [BusinessRuleTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './business-rule-timeline.html',
  styleUrl: './business-rule-timeline.scss',
})
export class BusinessRuleTimeline {
  readonly businessRules = input.required<readonly BusinessRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.businessRules()
      .filter((one) => one.validFrom)
      .sort((a, b) => (a.validFrom ?? '').localeCompare(b.validFrom ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, BusinessRule[]>();
    for (const one of dated) {
      const month = (one.validFrom ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUSINESS_RULE_AREA_OPTIONS = BUSINESS_RULE_AREA_OPTIONS;
}
