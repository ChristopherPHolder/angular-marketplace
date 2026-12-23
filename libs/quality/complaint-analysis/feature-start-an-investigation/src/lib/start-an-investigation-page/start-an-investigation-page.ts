import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ComplaintAnalysisStore } from '@marketplace/quality/complaint-analysis/data-access';
import { STEPS } from '../start-an-investigation-steps';

/** Dig into a pattern before more goods go out. */
@Component({
  selector: 'quality-start-an-investigation-page',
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
  templateUrl: './start-an-investigation-page.html',
})
export class StartAnInvestigationPage {
  private readonly store = inject(ComplaintAnalysisStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'quality/complaint-analysis/start-an-investigation',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Start an investigation',
      description: 'Dig into a pattern before more goods go out.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'start-an-investigation',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
