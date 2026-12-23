import { Component, inject } from '@angular/core';
import { TiersStore } from '@marketplace/contract-pricing/tiers/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../define-volume-tiers-steps';

/** Say from which quantity each price applies. */
@Component({
  selector: 'contract-pricing-define-volume-tiers-page',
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
  templateUrl: './define-volume-tiers-page.html',
})
export class DefineVolumeTiersPage {
  private readonly store = inject(TiersStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/tiers/define-volume-tiers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Define volume tiers',
      description: 'Say from which quantity each price applies.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('define-volume-tiers', this.flow.answers()),
    );
  }
}
