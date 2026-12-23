import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/merchandising/home/data-access';
import { STEPS } from '../plan-the-week-steps';

/** Decide what takes the front of the shop for the next seven days. */
@Component({
  selector: 'merchandising-plan-the-week-page',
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
  templateUrl: './plan-the-week-page.html',
})
export class PlanTheWeekPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'merchandising/home/plan-the-week',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan the week',
      description:
        'Decide what takes the front of the shop for the next seven days.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-the-week', this.flow.answers(), this.listingId()),
    );
  }
}
