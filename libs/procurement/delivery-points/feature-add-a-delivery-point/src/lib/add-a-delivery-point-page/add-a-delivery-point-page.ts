import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { DeliveryPointsStore } from '@marketplace/procurement/delivery-points/data-access';
import { STEPS } from '../add-a-delivery-point-steps';
import { addressDraftFrom } from '../address-draft';

/** Somewhere new to receive goods. */
@Component({
  selector: 'procurement-add-a-delivery-point-page',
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
  templateUrl: './add-a-delivery-point-page.html',
})
export class AddADeliveryPointPage {
  private readonly store = inject(DeliveryPointsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'procurement/delivery-points/add-a-delivery-point',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Add a delivery point',
      description: 'Somewhere new to receive goods.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = addressDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
