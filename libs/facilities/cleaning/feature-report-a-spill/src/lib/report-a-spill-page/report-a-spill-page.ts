import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CleaningStore } from '@marketplace/facilities/cleaning/data-access';
import { STEPS } from '../report-a-spill-steps';

/** Something on the floor that somebody could slip on. */
@Component({
  selector: 'facilities-report-a-spill-page',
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
  templateUrl: './report-a-spill-page.html',
})
export class ReportASpillPage {
  private readonly store = inject(CleaningStore);

  protected readonly flow = injectFormFlow(
    'facilities/cleaning/report-a-spill',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a spill',
      description: 'Something on the floor that somebody could slip on.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-a-spill', this.flow.answers()),
    );
  }
}
