import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';

import { StoreTitlePipe } from '../store-title-pipe';

/** What happened to one store and what is still ahead, from its dates. */
@Component({
  selector: 'entity-store-activity',
  imports: [DatePipe, NumberPipe, StoreTitlePipe, TextPipe],
  templateUrl: './store-activity.html',
  styleUrl: './store-activity.scss',
})
export class StoreActivity {
  readonly store = input.required<Store>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Open since', at: this.store().openedAt }]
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
