import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SparePartsStore } from '@marketplace/repairs/spare-parts/data-access';
import { STEPS } from '../order-a-spare-part-steps';

/** Which part, how many, and for which job. */
@Component({
  selector: 'repairs-order-a-spare-part-page',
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
  templateUrl: './order-a-spare-part-page.html',
})
export class OrderASparePartPage {
  private readonly store = inject(SparePartsStore);

  protected readonly flow = injectFormFlow(
    'repairs/spare-parts/order-a-spare-part',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Order a spare part',
      description: 'Which part, how many, and for which job.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('order-a-spare-part', this.flow.answers()),
    );
  }
}
