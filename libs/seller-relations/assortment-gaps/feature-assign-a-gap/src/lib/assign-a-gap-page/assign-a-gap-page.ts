import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AssortmentGapsStore } from '@marketplace/seller-relations/assortment-gaps/data-access';
import { STEPS } from '../assign-a-gap-steps';

/** A gap without a name stays open. */
@Component({
  selector: 'seller-relations-assign-a-gap-page',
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
  templateUrl: './assign-a-gap-page.html',
})
export class AssignAGapPage {
  private readonly store = inject(AssortmentGapsStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/assortment-gaps/assign-a-gap',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign a gap',
      description: 'A gap without a name stays open.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-a-gap', this.flow.answers()),
    );
  }
}
