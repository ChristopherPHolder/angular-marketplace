import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  ROUTE_STATUSES,
  Route,
  RouteStatus,
} from '@marketplace/entities/route/model';

const WAY: readonly RouteStatus[] = ['planned', 'driving', 'finished'];

/** What there is to know about this round. */
@Component({
  selector: 'field-service-dispatch-slot-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="route().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class DispatchSlotPageStory {
  readonly route = input.required<Route>();

  protected readonly statuses = ROUTE_STATUSES;
  protected readonly way = WAY;
}
