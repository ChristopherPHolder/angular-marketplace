import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NodesStore } from '@marketplace/fulfilment/nodes/data-access';
import { STEPS } from '../add-a-location-steps';

/** Bring a warehouse or shop into the network. */
@Component({
  selector: 'fulfilment-add-a-location-page',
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
  templateUrl: './add-a-location-page.html',
})
export class AddALocationPage {
  private readonly store = inject(NodesStore);

  protected readonly flow = injectFormFlow(
    'fulfilment/nodes/add-a-location',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a location',
      description: 'Bring a warehouse or shop into the network.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-location', this.flow.answers()),
    );
  }
}
