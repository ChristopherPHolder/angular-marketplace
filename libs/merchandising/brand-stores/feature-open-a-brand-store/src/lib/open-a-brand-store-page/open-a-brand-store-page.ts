import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BrandStoresStore } from '@marketplace/merchandising/brand-stores/data-access';
import { STEPS } from '../open-a-brand-store-steps';

/** Give a brand its own page with its own order. */
@Component({
  selector: 'merchandising-open-a-brand-store-page',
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
  templateUrl: './open-a-brand-store-page.html',
})
export class OpenABrandStorePage {
  private readonly store = inject(BrandStoresStore);

  protected readonly flow = injectFormFlow(
    'merchandising/brand-stores/open-a-brand-store',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Open a brand store',
      description: 'Give a brand its own page with its own order.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('open-a-brand-store', this.flow.answers()),
    );
  }
}
