import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GreenClaimsStore } from '@marketplace/sustainability/green-claims/data-access';
import { STEPS } from '../substantiate-a-claim-steps';

/** Attach proof before a green word goes on a listing. */
@Component({
  selector: 'sustainability-substantiate-a-claim-page',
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
  templateUrl: './substantiate-a-claim-page.html',
})
export class SubstantiateAClaimPage {
  private readonly store = inject(GreenClaimsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'sustainability/green-claims/substantiate-a-claim',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Substantiate a claim',
      description: 'Attach proof before a green word goes on a listing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'substantiate-a-claim',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
