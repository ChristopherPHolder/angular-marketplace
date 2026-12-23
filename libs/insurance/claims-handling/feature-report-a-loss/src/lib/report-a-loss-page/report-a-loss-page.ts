import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ClaimsHandlingStore } from '@marketplace/insurance/claims-handling/data-access';
import { STEPS } from '../report-a-loss-steps';

/** Tell us what happened while it is fresh. */
@Component({
  selector: 'insurance-report-a-loss-page',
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
  templateUrl: './report-a-loss-page.html',
})
export class ReportALossPage {
  private readonly store = inject(ClaimsHandlingStore);

  protected readonly flow = injectFormFlow(
    'insurance/claims-handling/report-a-loss',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a loss',
      description: 'Tell us what happened while it is fresh.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-a-loss', this.flow.answers()),
    );
  }
}
