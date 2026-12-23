import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';

import { LotTitlePipe } from '../lot-title-pipe';

/** What happened to one lot and what is still ahead, from its dates. */
@Component({
  selector: 'entity-lot-activity',
  imports: [DatePipe, LotTitlePipe, NumberPipe, TextPipe],
  templateUrl: './lot-activity.html',
  styleUrl: './lot-activity.scss',
})
export class LotActivity {
  readonly lot = input.required<Lot>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Closes', at: this.lot().closesAt }]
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
