import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SellerTiersStore } from '@marketplace/seller-relations/seller-tiers/data-access';
import { STEPS } from '../grant-a-level-exception-steps';

/** Sometimes a bad month has a good reason. */
@Component({
  selector: 'seller-relations-grant-a-level-exception-page',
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
  templateUrl: './grant-a-level-exception-page.html',
})
export class GrantALevelExceptionPage {
  private readonly store = inject(SellerTiersStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/seller-tiers/grant-a-level-exception',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grant a level exception',
      description: 'Sometimes a bad month has a good reason.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('grant-a-level-exception', this.flow.answers()),
    );
  }
}
