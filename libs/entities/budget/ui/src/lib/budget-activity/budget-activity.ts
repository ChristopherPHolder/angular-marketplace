import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Budget } from '@marketplace/entities/budget/model';

import { BudgetTitlePipe } from '../budget-title-pipe';

/** What happened to one budget and what is still ahead, from its dates. */
@Component({
  selector: 'entity-budget-activity',
  imports: [BudgetTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './budget-activity.html',
  styleUrl: './budget-activity.scss',
})
export class BudgetActivity {
  readonly budget = input.required<Budget>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'From', at: this.budget().startsAt },
      { label: 'Until', at: this.budget().endsAt },
    ]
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
