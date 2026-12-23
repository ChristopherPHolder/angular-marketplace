import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HandoversStore } from '@marketplace/rentals/handovers/data-access';
import { STEPS } from '../report-missing-parts-steps';

/** A key, a cable or a whole attachment did not come back. */
@Component({
  selector: 'rentals-report-missing-parts-page',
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
  templateUrl: './report-missing-parts-page.html',
})
export class ReportMissingPartsPage {
  private readonly store = inject(HandoversStore);

  protected readonly flow = injectFormFlow(
    'rentals/handovers/report-missing-parts',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report missing parts',
      description: 'A key, a cable or a whole attachment did not come back.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-missing-parts', this.flow.answers()),
    );
  }
}
