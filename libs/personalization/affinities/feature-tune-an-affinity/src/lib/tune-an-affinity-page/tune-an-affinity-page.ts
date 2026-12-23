import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AffinitiesStore } from '@marketplace/personalization/affinities/data-access';
import { STEPS } from '../tune-an-affinity-steps';

/** Correct what the data gets wrong. */
@Component({
  selector: 'personalization-tune-an-affinity-page',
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
  templateUrl: './tune-an-affinity-page.html',
})
export class TuneAnAffinityPage {
  private readonly store = inject(AffinitiesStore);

  protected readonly flow = injectFormFlow(
    'personalization/affinities/tune-an-affinity',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Tune an affinity',
      description: 'Correct what the data gets wrong.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('tune-an-affinity', this.flow.answers()),
    );
  }
}
