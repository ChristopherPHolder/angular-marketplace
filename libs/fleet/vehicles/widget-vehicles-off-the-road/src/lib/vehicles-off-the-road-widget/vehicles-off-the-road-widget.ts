import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { VehicleCard, VehicleRow } from '@marketplace/entities/vehicle/ui';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';
import {
  VehiclesOffTheRoadOptions,
  readVehiclesOffTheRoadOptions,
} from '../vehicles-off-the-road-options';

/** Vehicles, so the ones in the workshop are not planned. */
@Component({
  selector: 'fleet-vehicles-off-the-road-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    VehicleCard,
    VehicleRow,
  ],
  templateUrl: './vehicles-off-the-road-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((vehicles.hasValue() && !vehicles.value().items.length))`,
  },
})
export class VehiclesOffTheRoadWidget {
  private readonly widget = injectWidget<VehiclesOffTheRoadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VehiclesStore);
  protected readonly design = this.widget.design ?? 'cards';
  protected readonly options = readVehiclesOffTheRoadOptions(
    this.widget.options,
  );
  protected readonly vehicles = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
