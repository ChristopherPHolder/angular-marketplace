import { Component, inject } from '@angular/core';
import { BrandRegistryStore } from '@marketplace/catalog-ops/brand-registry/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../register-a-brand-steps';

/** Protect your brand name on this market. */
@Component({
  selector: 'catalog-ops-register-a-brand-page',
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
  templateUrl: './register-a-brand-page.html',
})
export class RegisterABrandPage {
  private readonly store = inject(BrandRegistryStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/brand-registry/register-a-brand',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Register a brand',
      description: 'Protect your brand name on this market.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('register-a-brand', this.flow.answers()),
    );
  }
}
