import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Recall } from '@marketplace/entities/recall/model';

import { RecallTitlePipe } from '../recall-title-pipe';

/** What happened to one recall and what is still ahead, from its dates. */
@Component({
  selector: 'entity-recall-activity',
  imports: [DatePipe, NumberPipe, RecallTitlePipe, TextPipe],
  templateUrl: './recall-activity.html',
  styleUrl: './recall-activity.scss',
})
export class RecallActivity {
  readonly recall = input.required<Recall>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Started', at: this.recall().startedAt }]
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
