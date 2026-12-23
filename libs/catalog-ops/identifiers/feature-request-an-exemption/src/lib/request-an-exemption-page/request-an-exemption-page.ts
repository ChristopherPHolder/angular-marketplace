import { Component, inject } from '@angular/core';
import { IdentifiersStore } from '@marketplace/catalog-ops/identifiers/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../request-an-exemption-steps';

/** Sell something that has no barcode. */
@Component({
  selector: 'catalog-ops-request-an-exemption-page',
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
  templateUrl: './request-an-exemption-page.html',
})
export class RequestAnExemptionPage {
  private readonly store = inject(IdentifiersStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/identifiers/request-an-exemption',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request an exemption',
      description: 'Sell something that has no barcode.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-an-exemption', this.flow.answers()),
    );
  }
}
