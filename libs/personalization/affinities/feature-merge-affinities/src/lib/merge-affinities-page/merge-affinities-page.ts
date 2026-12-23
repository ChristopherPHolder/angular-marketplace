import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AffinitiesStore } from '@marketplace/personalization/affinities/data-access';
import { STEPS } from '../merge-affinities-steps';

/** Two names for one taste split the signal. */
@Component({
  selector: 'personalization-merge-affinities-page',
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
  templateUrl: './merge-affinities-page.html',
})
export class MergeAffinitiesPage {
  private readonly store = inject(AffinitiesStore);

  protected readonly flow = injectFormFlow(
    'personalization/affinities/merge-affinities',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Merge affinities',
      description: 'Two names for one taste split the signal.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('merge-affinities', this.flow.answers()),
    );
  }
}
