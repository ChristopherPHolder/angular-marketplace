import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ROUTE_STATUSES,
  Route,
  nextRouteStatuses,
} from '@marketplace/entities/route/model';

/** Every status one round can have, where it is now and what may come next. */
@Component({
  selector: 'entity-route-flow',
  imports: [TextPipe],
  templateUrl: './route-flow.html',
  styleUrl: './route-flow.scss',
})
export class RouteFlow {
  readonly route = input.required<Route>();

  protected readonly looking = linkedSignal(() => this.route().status);
  protected readonly steps = computed(() => {
    const next = nextRouteStatuses(this.route());
    return ROUTE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.route().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextRouteStatuses({ ...this.route(), status: this.looking() });
    return ROUTE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
