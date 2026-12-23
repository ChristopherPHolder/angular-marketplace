import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GiftProgramsStore } from '@marketplace/rewards/gift-programs/data-access';
import { STEPS } from '../set-up-a-gift-program-steps';

/** Let your company give without choosing for each person. */
@Component({
  selector: 'rewards-set-up-a-gift-program-page',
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
  templateUrl: './set-up-a-gift-program-page.html',
})
export class SetUpAGiftProgramPage {
  private readonly store = inject(GiftProgramsStore);

  protected readonly flow = injectFormFlow(
    'rewards/gift-programs/set-up-a-gift-program',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set up a gift program',
      description: 'Let your company give without choosing for each person.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-up-a-gift-program', this.flow.answers()),
    );
  }
}
