import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LoansStore } from '@marketplace/treasury/loans/data-access';
import { STEPS } from '../draw-on-a-facility-steps';

/** Take money from an agreed credit line. */
@Component({
  selector: 'treasury-draw-on-a-facility-page',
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
  templateUrl: './draw-on-a-facility-page.html',
})
export class DrawOnAFacilityPage {
  private readonly store = inject(LoansStore);

  protected readonly flow = injectFormFlow(
    'treasury/loans/draw-on-a-facility',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Draw on a facility',
      description: 'Take money from an agreed credit line.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('draw-on-a-facility', this.flow.answers()),
    );
  }
}
