import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AwardsStore } from '@marketplace/sourcing/awards/data-access';
import { STEPS } from '../split-an-award-steps';

/** Share the volume between two suppliers to lower risk. */
@Component({
  selector: 'sourcing-split-an-award-page',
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
  templateUrl: './split-an-award-page.html',
})
export class SplitAnAwardPage {
  private readonly store = inject(AwardsStore);

  protected readonly flow = injectFormFlow(
    'sourcing/awards/split-an-award',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Split an award',
      description: 'Share the volume between two suppliers to lower risk.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('split-an-award', this.flow.answers()),
    );
  }
}
