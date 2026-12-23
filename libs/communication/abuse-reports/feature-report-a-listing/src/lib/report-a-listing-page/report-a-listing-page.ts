import { Component, inject, input } from '@angular/core';
import { AbuseReportsStore } from '@marketplace/communication/abuse-reports/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { abuseReportDraftFrom } from '../abuse-report-draft';
import { STEPS } from '../report-a-listing-steps';

/** The seller won't know who told us. */
@Component({
  selector: 'communication-report-a-listing-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './report-a-listing-page.html',
})
export class ReportAListingPage {
  private readonly store = inject(AbuseReportsStore);
  private readonly session = inject(Session);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'communication/abuse-reports/report-a-listing',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a listing',
      description: 'The seller won’t know who told us.',
    }));
  }

  protected send(): Promise<boolean> {
    const draft = abuseReportDraftFrom(this.flow.answers(), {
      listingId: this.listingId() ?? '',
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.report(draft));
  }
}
