import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Vehicle } from '@marketplace/entities/vehicle/model';
import { VehicleTitlePipe } from '@marketplace/entities/vehicle/ui';

/** Tells one of the vehicles from the others. */
@Component({
  selector: 'fleet-vehicles-page-item',
  imports: [Icon, MarketLink, VehicleTitlePipe],
  template: `<span class="mark"><ds-icon name="truck" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'fleet/vehicles/vehicle/' + vehicle().id"
        >{{ vehicle() | vehicleTitle }}</a
      >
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
  `,
})
export class VehiclesPageItem {
  readonly vehicle = input.required<Vehicle>();
}
