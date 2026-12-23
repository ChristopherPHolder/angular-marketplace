import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OffsetsStore } from '@marketplace/sustainability/offsets/data-access';
import { STEPS } from '../buy-offsets-steps';

/** Buy certificates for what we could not avoid. */
@Component({
  selector: 'sustainability-buy-offsets-page',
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
  templateUrl: './buy-offsets-page.html',
})
export class BuyOffsetsPage {
  private readonly store = inject(OffsetsStore);

  protected readonly flow = injectFormFlow(
    'sustainability/offsets/buy-offsets',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Buy offsets',
      description: 'Buy certificates for what we could not avoid.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('buy-offsets', this.flow.answers()),
    );
  }
}
