import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';
import { STEPS } from '../add-a-vehicle-steps';
import { vehicleDraftFrom } from '../vehicle-draft';

/** Take the figures from the registration papers. */
@Component({
  selector: 'fleet-add-a-vehicle-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './add-a-vehicle-page.html',
})
export class AddAVehiclePage {
  private readonly store = inject(VehiclesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'fleet/vehicles/add-a-vehicle',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Add a vehicle',
      description: 'Take the figures from the registration papers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = vehicleDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
