import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SpareSuppliesStore } from '@marketplace/facilities/spare-supplies/data-access';
import { STEPS } from '../reorder-supplies-steps';

/** Top up what runs low. */
@Component({
  selector: 'facilities-reorder-supplies-page',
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
  templateUrl: './reorder-supplies-page.html',
})
export class ReorderSuppliesPage {
  private readonly store = inject(SpareSuppliesStore);

  protected readonly flow = injectFormFlow(
    'facilities/spare-supplies/reorder-supplies',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reorder supplies',
      description: 'Top up what runs low.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reorder-supplies', this.flow.answers()),
    );
  }
}
