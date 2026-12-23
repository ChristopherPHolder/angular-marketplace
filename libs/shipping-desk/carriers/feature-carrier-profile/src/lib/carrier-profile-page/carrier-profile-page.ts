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
  Carrier,
  CarrierStatus,
  carrierTitle,
} from '@marketplace/entities/carrier/model';
import {
  CarrierCard,
  CarrierHighlight,
  CarrierInspector,
  CarrierLabel,
  CarrierTitlePipe,
} from '@marketplace/entities/carrier/ui';
import { CarriersStore } from '@marketplace/shipping-desk/carriers/data-access';
import { CarrierProfilePageFacts } from '../carrier-profile-page-facts/carrier-profile-page-facts';
import { CarrierProfilePageStory } from '../carrier-profile-page-story/carrier-profile-page-story';

/** Services, areas, contract and record. */
@Component({
  selector: 'shipping-desk-carrier-profile-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CarrierCard,
    CarrierHighlight,
    CarrierInspector,
    CarrierLabel,
    CarrierProfilePageFacts,
    CarrierProfilePageStory,
    CarrierTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './carrier-profile-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CarrierProfilePage {
  private readonly store = inject(CarriersStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('shipping-desk.carriers.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly carrier = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.carrier.hasValue() &&
    this.permissions.can('shipping-desk.carriers.manage')
      ? this.store.steps(this.carrier.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const carrier = this.carrier.hasValue()
        ? this.carrier.value()
        : undefined;
      return {
        title: carrier ? carrierTitle(carrier) : 'Carrier profile',
        description: 'Services, areas, contract and record.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: CarrierStatus): Promise<void> {
    const carrier = this.carrier.value();
    if (!carrier) return;
    await this.moving.run(async () =>
      this.carrier.set(await this.store.move(carrier, status)),
    );
  }
  protected async save(changes: Partial<Carrier>): Promise<void> {
    const carrier = this.carrier.value();
    if (!carrier) return;
    await this.saving.run(async () =>
      this.carrier.set(await this.store.change(carrier.id, changes)),
    );
  }
}
