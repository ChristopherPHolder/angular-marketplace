import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Route } from '@marketplace/entities/route/model';
import { RouteTitlePipe } from '@marketplace/entities/route/ui';

/** Tells one of the rounds from the others. */
@Component({
  selector: 'fleet-routes-page-item',
  imports: [Icon, MarketLink, RouteTitlePipe],
  template: `<span class="mark"><ds-icon name="map-pin" [size]="20" /></span>
    <div>
      <a class="title" [coreMarketLink]="'fleet/routes/route/' + route().id">{{
        route() | routeTitle
      }}</a>
      <small>
        @if (route().vehicleId) {
          <span>{{ route().vehicleName }}</span>
        }
        @if (route().userId) {
          <span>{{ route().userName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class RoutesPageItem {
  readonly route = input.required<Route>();
}
