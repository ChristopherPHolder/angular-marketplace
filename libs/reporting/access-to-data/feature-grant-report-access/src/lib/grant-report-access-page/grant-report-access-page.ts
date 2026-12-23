import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccessToDataStore } from '@marketplace/reporting/access-to-data/data-access';
import { STEPS } from '../grant-report-access-steps';

/** Open a report to someone who needs it. */
@Component({
  selector: 'reporting-grant-report-access-page',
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
  templateUrl: './grant-report-access-page.html',
})
export class GrantReportAccessPage {
  private readonly store = inject(AccessToDataStore);

  protected readonly flow = injectFormFlow(
    'reporting/access-to-data/grant-report-access',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grant report access',
      description: 'Open a report to someone who needs it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('grant-report-access', this.flow.answers()),
    );
  }
}
