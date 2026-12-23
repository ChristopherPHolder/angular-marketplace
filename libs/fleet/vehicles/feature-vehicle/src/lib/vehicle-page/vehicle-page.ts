import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Vehicle,
  VehicleStatus,
  vehicleTitle,
} from '@marketplace/entities/vehicle/model';
import {
  VehicleHighlight,
  VehicleInspector,
  VehicleLabel,
  VehicleTile,
  VehicleTitlePipe,
} from '@marketplace/entities/vehicle/ui';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';
import { VehiclePageFacts } from '../vehicle-page-facts/vehicle-page-facts';
import { VehiclePageStory } from '../vehicle-page-story/vehicle-page-story';

/** How much it carries, how far it has driven, and what is wrong with it. */
@Component({
  selector: 'fleet-vehicle-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    VehicleHighlight,
    VehicleInspector,
    VehicleLabel,
    VehiclePageFacts,
    VehiclePageStory,
    VehicleTile,
    VehicleTitlePipe,
  ],
  templateUrl: './vehicle-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class VehiclePage {
  private readonly store = inject(VehiclesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('fleet.vehicles.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly vehicle = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.vehicle.hasValue() && this.permissions.can('fleet.vehicles.manage')
      ? this.store.steps(this.vehicle.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const vehicle = this.vehicle.hasValue()
        ? this.vehicle.value()
        : undefined;
      return {
        title: vehicle ? vehicleTitle(vehicle) : 'Vehicle',
        description: vehicle?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: VehicleStatus): Promise<void> {
    const vehicle = this.vehicle.value();
    if (!vehicle) return;
    await this.moving.run(async () =>
      this.vehicle.set(await this.store.move(vehicle, status)),
    );
  }
  protected async save(changes: Partial<Vehicle>): Promise<void> {
    const vehicle = this.vehicle.value();
    if (!vehicle) return;
    await this.saving.run(async () =>
      this.vehicle.set(await this.store.change(vehicle.id, changes)),
    );
  }
}
