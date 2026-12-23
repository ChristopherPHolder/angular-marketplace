import { Component, inject } from '@angular/core';
import { IdentifiersStore } from '@marketplace/catalog-ops/identifiers/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../claim-an-identifier-range-steps';

/** Register the block of numbers you own. */
@Component({
  selector: 'catalog-ops-claim-an-identifier-range-page',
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
  templateUrl: './claim-an-identifier-range-page.html',
})
export class ClaimAnIdentifierRangePage {
  private readonly store = inject(IdentifiersStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/identifiers/claim-an-identifier-range',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Claim an identifier range',
      description: 'Register the block of numbers you own.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('claim-an-identifier-range', this.flow.answers()),
    );
  }
}
