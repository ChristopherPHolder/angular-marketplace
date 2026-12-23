import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CustomsPapersStore } from '@marketplace/shipping-desk/customs-papers/data-access';
import { STEPS } from '../add-commodity-codes-steps';

/** The right code now saves a held parcel later. */
@Component({
  selector: 'shipping-desk-add-commodity-codes-page',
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
  templateUrl: './add-commodity-codes-page.html',
})
export class AddCommodityCodesPage {
  private readonly store = inject(CustomsPapersStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/customs-papers/add-commodity-codes',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add commodity codes',
      description: 'The right code now saves a held parcel later.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-commodity-codes', this.flow.answers()),
    );
  }
}
