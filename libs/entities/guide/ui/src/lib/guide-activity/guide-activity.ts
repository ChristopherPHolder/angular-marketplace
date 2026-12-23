import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Guide } from '@marketplace/entities/guide/model';

import { GuideTitlePipe } from '../guide-title-pipe';

/** What happened to one guide and what is still ahead, from its dates. */
@Component({
  selector: 'entity-guide-activity',
  imports: [DatePipe, GuideTitlePipe, NumberPipe, TextPipe],
  templateUrl: './guide-activity.html',
  styleUrl: './guide-activity.scss',
})
export class GuideActivity {
  readonly guide = input.required<Guide>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.guide().startsAt },
      { label: 'Published', at: this.guide().publishedAt },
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
