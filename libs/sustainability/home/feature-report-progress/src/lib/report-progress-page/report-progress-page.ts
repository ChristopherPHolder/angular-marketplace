import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/sustainability/home/data-access';
import { STEPS } from '../report-progress-steps';

/** Say how far an initiative has come. */
@Component({
  selector: 'sustainability-report-progress-page',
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
  templateUrl: './report-progress-page.html',
})
export class ReportProgressPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'sustainability/home/report-progress',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report progress',
      description: 'Say how far an initiative has come.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-progress', this.flow.answers()),
    );
  }
}
