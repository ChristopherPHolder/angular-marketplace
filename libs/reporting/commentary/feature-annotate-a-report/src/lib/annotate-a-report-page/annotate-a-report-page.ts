import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CommentaryStore } from '@marketplace/reporting/commentary/data-access';
import { STEPS } from '../annotate-a-report-steps';

/** Explain a spike before someone asks. */
@Component({
  selector: 'reporting-annotate-a-report-page',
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
  templateUrl: './annotate-a-report-page.html',
})
export class AnnotateAReportPage {
  private readonly store = inject(CommentaryStore);

  protected readonly flow = injectFormFlow(
    'reporting/commentary/annotate-a-report',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Annotate a report',
      description: 'Explain a spike before someone asks.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('annotate-a-report', this.flow.answers()),
    );
  }
}
