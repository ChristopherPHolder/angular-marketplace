import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierFootprintStore } from '@marketplace/sustainability/supplier-footprint/data-access';
import { STEPS } from '../request-a-disclosure-steps';

/** Ask for emissions and policies. */
@Component({
  selector: 'sustainability-request-a-disclosure-page',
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
  templateUrl: './request-a-disclosure-page.html',
})
export class RequestADisclosurePage {
  private readonly store = inject(SupplierFootprintStore);

  protected readonly flow = injectFormFlow(
    'sustainability/supplier-footprint/request-a-disclosure',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a disclosure',
      description: 'Ask for emissions and policies.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-disclosure', this.flow.answers()),
    );
  }
}
