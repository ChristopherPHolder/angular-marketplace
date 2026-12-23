import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { BusinessRule } from '@marketplace/entities/business-rule/model';

/** The numbers of all rules together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-business-rule-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './business-rule-figures.html',
  styleUrl: './business-rule-figures.scss',
})
export class BusinessRuleFigures {
  readonly businessRules = input.required<readonly BusinessRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly priority = computed(() =>
    this.figure(
      this.businessRules().map((one) => one.priority),
      undefined,
    ),
  );
  protected readonly matches = computed(() =>
    this.figure(
      this.businessRules().map((one) => one.matches),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency,
    };
  }
}
