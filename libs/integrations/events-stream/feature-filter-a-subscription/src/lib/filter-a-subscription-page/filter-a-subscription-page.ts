import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EventsStreamStore } from '@marketplace/integrations/events-stream/data-access';
import { STEPS } from '../filter-a-subscription-steps';

/** Less noise for the receiver. */
@Component({
  selector: 'integrations-filter-a-subscription-page',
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
  templateUrl: './filter-a-subscription-page.html',
})
export class FilterASubscriptionPage {
  private readonly store = inject(EventsStreamStore);

  protected readonly flow = injectFormFlow(
    'integrations/events-stream/filter-a-subscription',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Filter a subscription',
      description: 'Less noise for the receiver.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('filter-a-subscription', this.flow.answers()),
    );
  }
}
