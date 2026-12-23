import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RetentionStore } from '@marketplace/recurring/retention/data-access';
import { STEPS } from '../build-a-save-offer-steps';

/** Make something better than leaving. */
@Component({
  selector: 'recurring-build-a-save-offer-page',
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
  templateUrl: './build-a-save-offer-page.html',
})
export class BuildASaveOfferPage {
  private readonly store = inject(RetentionStore);

  protected readonly flow = injectFormFlow(
    'recurring/retention/build-a-save-offer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build a save offer',
      description: 'Make something better than leaving.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('build-a-save-offer', this.flow.answers()),
    );
  }
}
