import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BirthdaysStore } from '@marketplace/rewards/birthdays/data-access';
import { STEPS } from '../create-a-milestone-reward-steps';

/** Choose an occasion and a present. */
@Component({
  selector: 'rewards-create-a-milestone-reward-page',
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
  templateUrl: './create-a-milestone-reward-page.html',
})
export class CreateAMilestoneRewardPage {
  private readonly store = inject(BirthdaysStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/birthdays/create-a-milestone-reward',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a milestone reward',
      description: 'Choose an occasion and a present.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'create-a-milestone-reward',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
