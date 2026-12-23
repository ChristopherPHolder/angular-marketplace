import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { FollowUpsStore } from '@marketplace/customers/follow-ups/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../plan-a-follow-up-steps';

/** Write down what you promised. */
@Component({
  selector: 'customers-plan-a-follow-up-page',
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
  templateUrl: './plan-a-follow-up-page.html',
})
export class PlanAFollowUpPage {
  private readonly store = inject(FollowUpsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'customers/follow-ups/plan-a-follow-up',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan a follow-up',
      description: 'Write down what you promised.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-a-follow-up', this.flow.answers(), this.userId()),
    );
  }
}
