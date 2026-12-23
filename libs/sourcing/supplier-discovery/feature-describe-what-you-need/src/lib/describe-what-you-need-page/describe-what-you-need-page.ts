import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierDiscoveryStore } from '@marketplace/sourcing/supplier-discovery/data-access';
import { STEPS } from '../describe-what-you-need-steps';

/** Tell us what you want made or delivered. */
@Component({
  selector: 'sourcing-describe-what-you-need-page',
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
  templateUrl: './describe-what-you-need-page.html',
})
export class DescribeWhatYouNeedPage {
  private readonly store = inject(SupplierDiscoveryStore);

  protected readonly flow = injectFormFlow(
    'sourcing/supplier-discovery/describe-what-you-need',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Describe what you need',
      description: 'Tell us what you want made or delivered.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('describe-what-you-need', this.flow.answers()),
    );
  }
}
