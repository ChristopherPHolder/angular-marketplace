import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BrandStoresStore } from '@marketplace/merchandising/brand-stores/data-access';
import { STEPS } from '../arrange-brand-modules-steps';

/** Decide what a visitor to the brand sees first. */
@Component({
  selector: 'merchandising-arrange-brand-modules-page',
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
  templateUrl: './arrange-brand-modules-page.html',
})
export class ArrangeBrandModulesPage {
  private readonly store = inject(BrandStoresStore);

  protected readonly flow = injectFormFlow(
    'merchandising/brand-stores/arrange-brand-modules',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Arrange brand modules',
      description: 'Decide what a visitor to the brand sees first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('arrange-brand-modules', this.flow.answers()),
    );
  }
}
