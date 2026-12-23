import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ROUTE_STATUSES,
  Route,
  routeOption,
} from '@marketplace/entities/route/model';

/** Where it stands, in a word and a color: planned, under way, finished, cancelled. */
@Component({
  selector: 'entity-route-label',
  imports: [Badge, TextPipe],
  templateUrl: './route-label.html',
  styleUrl: './route-label.scss',
})
export class RouteLabel {
  readonly route = input.required<Route>();

  protected readonly status = computed(() =>
    routeOption(ROUTE_STATUSES, this.route().status),
  );
}
