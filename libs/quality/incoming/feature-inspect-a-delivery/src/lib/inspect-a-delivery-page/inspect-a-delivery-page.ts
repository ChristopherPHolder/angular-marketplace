import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { IncomingStore } from '@marketplace/quality/incoming/data-access';
import { STEPS } from '../inspect-a-delivery-steps';

/** Check a sample before goods go on the shelf. */
@Component({
  selector: 'quality-inspect-a-delivery-page',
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
  templateUrl: './inspect-a-delivery-page.html',
})
export class InspectADeliveryPage {
  private readonly store = inject(IncomingStore);

  protected readonly flow = injectFormFlow(
    'quality/incoming/inspect-a-delivery',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Inspect a delivery',
      description: 'Check a sample before goods go on the shelf.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('inspect-a-delivery', this.flow.answers()),
    );
  }
}
