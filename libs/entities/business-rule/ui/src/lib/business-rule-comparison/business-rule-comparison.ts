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

/** Up to four rules next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-business-rule-comparison',
  imports: [BusinessRuleTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './business-rule-comparison.html',
  styleUrl: './business-rule-comparison.scss',
})
export class BusinessRuleComparison {
  readonly businessRules = input.required<readonly BusinessRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.businessRules()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.businessRules().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    priority: [...this.compared()].sort(
      (a, b) => (b.priority ?? 0) - (a.priority ?? 0),
    )[0]?.id,
    matches: [...this.compared()].sort(
      (a, b) => (b.matches ?? 0) - (a.matches ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof BusinessRule): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUSINESS_RULE_AREA_OPTIONS = BUSINESS_RULE_AREA_OPTIONS;
}
