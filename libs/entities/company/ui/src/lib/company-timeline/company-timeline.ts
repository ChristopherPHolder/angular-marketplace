import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COMPANY_INDUSTRY_OPTIONS,
  Company,
} from '@marketplace/entities/company/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CompanyTitlePipe } from '../company-title-pipe';

/** Companies in the order of with us since, month by month. */
@Component({
  selector: 'entity-company-timeline',
  imports: [CompanyTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './company-timeline.html',
  styleUrl: './company-timeline.scss',
})
export class CompanyTimeline {
  readonly companies = input.required<readonly Company[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.companies()
      .filter((one) => one.since)
      .sort((a, b) => (a.since ?? '').localeCompare(b.since ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Company[]>();
    for (const one of dated) {
      const month = (one.since ?? '').slice(0, 7);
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
  protected readonly COMPANY_INDUSTRY_OPTIONS = COMPANY_INDUSTRY_OPTIONS;
}
