import { Component, inject, input } from '@angular/core';
import { CompetitorWatchStore } from '@marketplace/contract-pricing/competitor-watch/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../track-a-competitor-price-steps';

/** Point us at an offer you want to watch. */
@Component({
  selector: 'contract-pricing-track-a-competitor-price-page',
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
  templateUrl: './track-a-competitor-price-page.html',
})
export class TrackACompetitorPricePage {
  private readonly store = inject(CompetitorWatchStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'contract-pricing/competitor-watch/track-a-competitor-price',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Track a competitor price',
      description: 'Point us at an offer you want to watch.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'track-a-competitor-price',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
