import { Component, inject } from '@angular/core';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../assign-a-catalog-to-accounts-steps';

/** Give accounts their range of products. */
@Component({
  selector: 'contract-pricing-assign-a-catalog-to-accounts-page',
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
  templateUrl: './assign-a-catalog-to-accounts-page.html',
})
export class AssignACatalogToAccountsPage {
  private readonly store = inject(CatalogsStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/catalogs/assign-a-catalog-to-accounts',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign a catalog to accounts',
      description: 'Give accounts their range of products.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-a-catalog-to-accounts', this.flow.answers()),
    );
  }
}
