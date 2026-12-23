import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ApplicationsReviewStore } from '@marketplace/seller-relations/applications-review/data-access';
import { STEPS } from '../decide-an-application-steps';

/** Accept, decline or ask again, always with a reason. */
@Component({
  selector: 'seller-relations-decide-an-application-page',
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
  templateUrl: './decide-an-application-page.html',
})
export class DecideAnApplicationPage {
  private readonly store = inject(ApplicationsReviewStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/applications-review/decide-an-application',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Decide an application',
      description: 'Accept, decline or ask again, always with a reason.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('decide-an-application', this.flow.answers()),
    );
  }
}
