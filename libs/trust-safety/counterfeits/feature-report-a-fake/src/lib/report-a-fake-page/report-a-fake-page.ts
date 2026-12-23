import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CounterfeitsStore } from '@marketplace/trust-safety/counterfeits/data-access';
import { STEPS } from '../report-a-fake-steps';

/** Point us to the copy and say how you can tell. */
@Component({
  selector: 'trust-safety-report-a-fake-page',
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
  templateUrl: './report-a-fake-page.html',
})
export class ReportAFakePage {
  private readonly store = inject(CounterfeitsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/counterfeits/report-a-fake',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a fake',
      description: 'Point us to the copy and say how you can tell.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-a-fake', this.flow.answers(), this.listingId()),
    );
  }
}
