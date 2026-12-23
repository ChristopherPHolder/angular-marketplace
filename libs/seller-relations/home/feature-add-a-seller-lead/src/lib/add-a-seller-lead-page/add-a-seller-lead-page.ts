import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/seller-relations/home/data-access';
import { STEPS } from '../add-a-seller-lead-steps';

/** Somebody worth winning? Write it down before you forget. */
@Component({
  selector: 'seller-relations-add-a-seller-lead-page',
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
  templateUrl: './add-a-seller-lead-page.html',
})
export class AddASellerLeadPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/home/add-a-seller-lead',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a seller lead',
      description: 'Somebody worth winning? Write it down before you forget.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-seller-lead', this.flow.answers()),
    );
  }
}
