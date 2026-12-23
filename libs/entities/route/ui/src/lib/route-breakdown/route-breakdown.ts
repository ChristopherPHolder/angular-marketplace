import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { ROUTE_STATUSES, Route } from '@marketplace/entities/route/model';

/** How many rounds there are of each kind and what they add up to. */
@Component({
  selector: 'entity-route-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './route-breakdown.html',
  styleUrl: './route-breakdown.scss',
})
export class RouteBreakdown {
  readonly routes = input.required<readonly Route[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = ROUTE_STATUSES;
    const all = this.routes();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.distance ?? 0), 0),
      };
    });
  });
}
