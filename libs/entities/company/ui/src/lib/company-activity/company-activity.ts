import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Company } from '@marketplace/entities/company/model';

import { CompanyTitlePipe } from '../company-title-pipe';

/** What happened to one company and what is still ahead, from its dates. */
@Component({
  selector: 'entity-company-activity',
  imports: [CompanyTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './company-activity.html',
  styleUrl: './company-activity.scss',
})
export class CompanyActivity {
  readonly company = input.required<Company>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'With us since', at: this.company().since }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
