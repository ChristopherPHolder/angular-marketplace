import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SwapsStore } from '@marketplace/staff/swaps/data-access';
import { STEPS } from '../offer-a-shift-steps';

/** Pick the shift and say what you would like instead. */
@Component({
  selector: 'staff-offer-a-shift-page',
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
  templateUrl: './offer-a-shift-page.html',
})
export class OfferAShiftPage {
  private readonly store = inject(SwapsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow('staff/swaps/offer-a-shift', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Offer a shift',
      description: 'Pick the shift and say what you would like instead.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('offer-a-shift', this.flow.answers(), this.userId()),
    );
  }
}
