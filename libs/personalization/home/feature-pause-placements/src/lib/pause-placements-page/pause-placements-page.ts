import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/personalization/home/data-access';
import { STEPS } from '../pause-placements-steps';

/** For sales days, faults or second thoughts. */
@Component({
  selector: 'personalization-pause-placements-page',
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
  templateUrl: './pause-placements-page.html',
})
export class PausePlacementsPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'personalization/home/pause-placements',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Pause placements',
      description: 'For sales days, faults or second thoughts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pause-placements', this.flow.answers()),
    );
  }
}
