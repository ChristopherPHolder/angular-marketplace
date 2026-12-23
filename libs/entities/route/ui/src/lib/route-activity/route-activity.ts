import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Route } from '@marketplace/entities/route/model';

import { RouteTitlePipe } from '../route-title-pipe';

/** What happened to one round and what is still ahead, from its dates. */
@Component({
  selector: 'entity-route-activity',
  imports: [DatePipe, NumberPipe, RouteTitlePipe, TextPipe],
  templateUrl: './route-activity.html',
  styleUrl: './route-activity.scss',
})
export class RouteActivity {
  readonly route = input.required<Route>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Leaves', at: this.route().startsAt }]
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
