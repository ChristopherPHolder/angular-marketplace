import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_AREA_OPTIONS,
  BUSINESS_RULE_STATUSES,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';

/** How many rules there are of each kind and what they add up to. */
@Component({
  selector: 'entity-business-rule-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './business-rule-breakdown.html',
  styleUrl: './business-rule-breakdown.scss',
})
export class BusinessRuleBreakdown {
  readonly businessRules = input.required<readonly BusinessRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'area'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? BUSINESS_RULE_STATUSES : BUSINESS_RULE_AREA_OPTIONS;
    const all = this.businessRules();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.priority ?? 0), 0),
      };
    });
  });
}
