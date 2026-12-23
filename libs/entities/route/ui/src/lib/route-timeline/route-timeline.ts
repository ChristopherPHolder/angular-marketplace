import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Route } from '@marketplace/entities/route/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RouteTitlePipe } from '../route-title-pipe';

/** Rounds in the order of leaves, month by month. */
@Component({
  selector: 'entity-route-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, RouteTitlePipe, TextPipe],
  templateUrl: './route-timeline.html',
  styleUrl: './route-timeline.scss',
})
export class RouteTimeline {
  readonly routes = input.required<readonly Route[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.routes()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Route[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
