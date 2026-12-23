import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';

import { TillTitlePipe } from '../till-title-pipe';

/** What happened to one till and what is still ahead, from its dates. */
@Component({
  selector: 'entity-till-activity',
  imports: [DatePipe, NumberPipe, TextPipe, TillTitlePipe],
  templateUrl: './till-activity.html',
  styleUrl: './till-activity.scss',
})
export class TillActivity {
  readonly till = input.required<Till>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Opened', at: this.till().openedAt }]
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
