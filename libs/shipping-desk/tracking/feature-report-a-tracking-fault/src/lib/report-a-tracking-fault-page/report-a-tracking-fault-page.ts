import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TrackingStore } from '@marketplace/shipping-desk/tracking/data-access';
import { STEPS } from '../report-a-tracking-fault-steps';

/** When the scan says one thing and the doorstep another. */
@Component({
  selector: 'shipping-desk-report-a-tracking-fault-page',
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
  templateUrl: './report-a-tracking-fault-page.html',
})
export class ReportATrackingFaultPage {
  private readonly store = inject(TrackingStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/tracking/report-a-tracking-fault',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a tracking fault',
      description: 'When the scan says one thing and the doorstep another.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-a-tracking-fault', this.flow.answers()),
    );
  }
}
