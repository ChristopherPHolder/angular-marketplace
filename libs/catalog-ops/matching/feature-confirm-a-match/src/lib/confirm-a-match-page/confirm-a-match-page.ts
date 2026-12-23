import { Component, inject, input } from '@angular/core';
import { MatchingStore } from '@marketplace/catalog-ops/matching/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../confirm-a-match-steps';

/** Say whether it is the same product. */
@Component({
  selector: 'catalog-ops-confirm-a-match-page',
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
  templateUrl: './confirm-a-match-page.html',
})
export class ConfirmAMatchPage {
  private readonly store = inject(MatchingStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'catalog-ops/matching/confirm-a-match',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Confirm a match',
      description: 'Say whether it is the same product.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('confirm-a-match', this.flow.answers(), this.listingId()),
    );
  }
}
