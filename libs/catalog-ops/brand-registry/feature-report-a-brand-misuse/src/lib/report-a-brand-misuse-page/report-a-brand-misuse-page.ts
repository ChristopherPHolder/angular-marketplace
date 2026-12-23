import { Component, inject } from '@angular/core';
import { BrandRegistryStore } from '@marketplace/catalog-ops/brand-registry/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../report-a-brand-misuse-steps';

/** Spotted a fake or an unauthorised seller? */
@Component({
  selector: 'catalog-ops-report-a-brand-misuse-page',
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
  templateUrl: './report-a-brand-misuse-page.html',
})
export class ReportABrandMisusePage {
  private readonly store = inject(BrandRegistryStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/brand-registry/report-a-brand-misuse',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a brand misuse',
      description: 'Spotted a fake or an unauthorised seller?',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-a-brand-misuse', this.flow.answers()),
    );
  }
}
