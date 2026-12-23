import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COMPANY_INDUSTRY_OPTIONS,
  COMPANY_STATUSES,
  Company,
} from '@marketplace/entities/company/model';

/** How many companies there are of each kind. */
@Component({
  selector: 'entity-company-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './company-breakdown.html',
  styleUrl: './company-breakdown.scss',
})
export class CompanyBreakdown {
  readonly companies = input.required<readonly Company[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'industry'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? COMPANY_STATUSES : COMPANY_INDUSTRY_OPTIONS;
    const all = this.companies();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
