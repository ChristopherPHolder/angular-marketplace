import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CollectionsAgencyStore } from '@marketplace/treasury/collections-agency/data-access';
import { STEPS } from '../hand-over-a-debt-steps';

/** Give up chasing alone and ask a collector. */
@Component({
  selector: 'treasury-hand-over-a-debt-page',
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
  templateUrl: './hand-over-a-debt-page.html',
})
export class HandOverADebtPage {
  private readonly store = inject(CollectionsAgencyStore);

  protected readonly flow = injectFormFlow(
    'treasury/collections-agency/hand-over-a-debt',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hand over a debt',
      description: 'Give up chasing alone and ask a collector.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('hand-over-a-debt', this.flow.answers()),
    );
  }
}
