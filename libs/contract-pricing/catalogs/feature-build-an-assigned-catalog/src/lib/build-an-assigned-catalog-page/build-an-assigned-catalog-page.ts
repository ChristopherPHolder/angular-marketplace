import { Component, inject } from '@angular/core';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../build-an-assigned-catalog-steps';

/** Pick what a group of accounts may buy. */
@Component({
  selector: 'contract-pricing-build-an-assigned-catalog-page',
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
  templateUrl: './build-an-assigned-catalog-page.html',
})
export class BuildAnAssignedCatalogPage {
  private readonly store = inject(CatalogsStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/catalogs/build-an-assigned-catalog',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build an assigned catalog',
      description: 'Pick what a group of accounts may buy.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('build-an-assigned-catalog', this.flow.answers()),
    );
  }
}
