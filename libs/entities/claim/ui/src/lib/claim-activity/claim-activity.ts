import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Claim } from '@marketplace/entities/claim/model';

import { ClaimTitlePipe } from '../claim-title-pipe';

/** What happened to one claim and what is still ahead, from its dates. */
@Component({
  selector: 'entity-claim-activity',
  imports: [ClaimTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './claim-activity.html',
  styleUrl: './claim-activity.scss',
})
export class ClaimActivity {
  readonly claim = input.required<Claim>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Opened', at: this.claim().openedAt },
      { label: 'Answer until', at: this.claim().answerBy },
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
