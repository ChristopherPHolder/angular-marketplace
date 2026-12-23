import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ApplicationsReviewStore } from '@marketplace/seller-relations/applications-review/data-access';
import { STEPS } from '../design-the-application-steps';

/** Ask only what you will use. */
@Component({
  selector: 'seller-relations-design-the-application-page',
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
  templateUrl: './design-the-application-page.html',
})
export class DesignTheApplicationPage {
  private readonly store = inject(ApplicationsReviewStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/applications-review/design-the-application',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Design the application',
      description: 'Ask only what you will use.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('design-the-application', this.flow.answers()),
    );
  }
}
