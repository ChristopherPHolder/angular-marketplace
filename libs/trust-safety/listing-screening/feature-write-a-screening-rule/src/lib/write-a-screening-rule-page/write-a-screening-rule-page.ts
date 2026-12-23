import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ListingScreeningStore } from '@marketplace/trust-safety/listing-screening/data-access';
import { STEPS } from '../write-a-screening-rule-steps';

/** Describe what to catch and what to do with it. */
@Component({
  selector: 'trust-safety-write-a-screening-rule-page',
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
  templateUrl: './write-a-screening-rule-page.html',
})
export class WriteAScreeningRulePage {
  private readonly store = inject(ListingScreeningStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/listing-screening/write-a-screening-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a screening rule',
      description: 'Describe what to catch and what to do with it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'write-a-screening-rule',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
