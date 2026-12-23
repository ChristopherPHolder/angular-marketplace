import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SpacesStore } from '@marketplace/facilities/spaces/data-access';
import { STEPS } from '../report-a-space-problem-steps';

/** A lamp, a chair or the heating. */
@Component({
  selector: 'facilities-report-a-space-problem-page',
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
  templateUrl: './report-a-space-problem-page.html',
})
export class ReportASpaceProblemPage {
  private readonly store = inject(SpacesStore);

  protected readonly flow = injectFormFlow(
    'facilities/spaces/report-a-space-problem',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a space problem',
      description: 'A lamp, a chair or the heating.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-a-space-problem', this.flow.answers()),
    );
  }
}
