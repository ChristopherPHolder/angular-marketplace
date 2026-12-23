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
  DeliveryArea,
  DeliveryAreaStatus,
  deliveryAreaTitle,
} from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaHighlight,
  DeliveryAreaInspector,
  DeliveryAreaLabel,
  DeliveryAreaTile,
  DeliveryAreaTitlePipe,
} from '@marketplace/entities/delivery-area/ui';
import { DeliveryAreasStore } from '@marketplace/fleet/delivery-areas/data-access';
import { DeliveryAreaPageFacts } from '../delivery-area-page-facts/delivery-area-page-facts';

/** Postal codes, fee, days and lead time of one area. */
@Component({
  selector: 'fleet-delivery-area-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    DeliveryAreaHighlight,
    DeliveryAreaInspector,
    DeliveryAreaLabel,
    DeliveryAreaPageFacts,
    DeliveryAreaTile,
    DeliveryAreaTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './delivery-area-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class DeliveryAreaPage {
  private readonly store = inject(DeliveryAreasStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('fleet.delivery-areas.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly deliveryArea = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.deliveryArea.hasValue() &&
    this.permissions.can('fleet.delivery-areas.manage')
      ? this.store.steps(this.deliveryArea.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const deliveryArea = this.deliveryArea.hasValue()
        ? this.deliveryArea.value()
        : undefined;
      return {
        title: deliveryArea ? deliveryAreaTitle(deliveryArea) : 'Delivery area',
        description: 'Postal codes, fee, days and lead time of one area.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: DeliveryAreaStatus): Promise<void> {
    const deliveryArea = this.deliveryArea.value();
    if (!deliveryArea) return;
    await this.moving.run(async () =>
      this.deliveryArea.set(await this.store.move(deliveryArea, status)),
    );
  }
  protected async save(changes: Partial<DeliveryArea>): Promise<void> {
    const deliveryArea = this.deliveryArea.value();
    if (!deliveryArea) return;
    await this.saving.run(async () =>
      this.deliveryArea.set(await this.store.change(deliveryArea.id, changes)),
    );
  }
}
