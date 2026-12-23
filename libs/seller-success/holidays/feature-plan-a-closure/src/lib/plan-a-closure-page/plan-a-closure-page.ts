import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HolidaysStore } from '@marketplace/seller-success/holidays/data-access';
import { STEPS } from '../plan-a-closure-steps';

/** Say when your shop is shut. */
@Component({
  selector: 'seller-success-plan-a-closure-page',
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
  templateUrl: './plan-a-closure-page.html',
})
export class PlanAClosurePage {
  private readonly store = inject(HolidaysStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'seller-success/holidays/plan-a-closure',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan a closure',
      description: 'Say when your shop is shut.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-a-closure', this.flow.answers(), this.listingId()),
    );
  }
}
