import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierFootprintStore } from '@marketplace/sustainability/supplier-footprint/data-access';
import { STEPS } from '../score-a-disclosure-steps';

/** Judge how complete and believable an answer is. */
@Component({
  selector: 'sustainability-score-a-disclosure-page',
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
  templateUrl: './score-a-disclosure-page.html',
})
export class ScoreADisclosurePage {
  private readonly store = inject(SupplierFootprintStore);

  protected readonly flow = injectFormFlow(
    'sustainability/supplier-footprint/score-a-disclosure',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Score a disclosure',
      description: 'Judge how complete and believable an answer is.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('score-a-disclosure', this.flow.answers()),
    );
  }
}
