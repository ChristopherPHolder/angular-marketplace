import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OffsetsStore } from '@marketplace/sustainability/offsets/data-access';
import { STEPS } from '../retire-offsets-steps';

/** Count certificates against a year, once and for good. */
@Component({
  selector: 'sustainability-retire-offsets-page',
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
  templateUrl: './retire-offsets-page.html',
})
export class RetireOffsetsPage {
  private readonly store = inject(OffsetsStore);

  protected readonly flow = injectFormFlow(
    'sustainability/offsets/retire-offsets',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Retire offsets',
      description: 'Count certificates against a year, once and for good.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('retire-offsets', this.flow.answers()),
    );
  }
}
