import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CarriersStore } from '@marketplace/shipping-desk/carriers/data-access';
import { STEPS } from '../add-a-carrier-steps';

/** Bring another firm to compare against. */
@Component({
  selector: 'shipping-desk-add-a-carrier-page',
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
  templateUrl: './add-a-carrier-page.html',
})
export class AddACarrierPage {
  private readonly store = inject(CarriersStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/carriers/add-a-carrier',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a carrier',
      description: 'Bring another firm to compare against.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-carrier', this.flow.answers()),
    );
  }
}
