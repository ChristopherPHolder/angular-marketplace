import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Case } from '@marketplace/entities/case/model';

import { CaseTitlePipe } from '../case-title-pipe';

/** What happened to one case and what is still ahead, from its dates. */
@Component({
  selector: 'entity-case-activity',
  imports: [CaseTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './case-activity.html',
  styleUrl: './case-activity.scss',
})
export class CaseActivity {
  readonly case = input.required<Case>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Opened', at: this.case().openedAt },
      { label: 'Updated', at: this.case().updatedAt },
      { label: 'Answer until', at: this.case().answerBy },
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
