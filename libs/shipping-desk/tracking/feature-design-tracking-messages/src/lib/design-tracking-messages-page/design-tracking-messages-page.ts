import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TrackingStore } from '@marketplace/shipping-desk/tracking/data-access';
import { STEPS } from '../design-tracking-messages-steps';

/** Say where the parcel is, in our voice. */
@Component({
  selector: 'shipping-desk-design-tracking-messages-page',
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
  templateUrl: './design-tracking-messages-page.html',
})
export class DesignTrackingMessagesPage {
  private readonly store = inject(TrackingStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/tracking/design-tracking-messages',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Design tracking messages',
      description: 'Say where the parcel is, in our voice.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('design-tracking-messages', this.flow.answers()),
    );
  }
}
