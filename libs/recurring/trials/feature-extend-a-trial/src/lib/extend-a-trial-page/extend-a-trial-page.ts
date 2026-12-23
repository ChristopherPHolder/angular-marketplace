import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TrialsStore } from '@marketplace/recurring/trials/data-access';
import { STEPS } from '../extend-a-trial-steps';

/** Give somebody more time to decide. */
@Component({
  selector: 'recurring-extend-a-trial-page',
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
  templateUrl: './extend-a-trial-page.html',
})
export class ExtendATrialPage {
  private readonly store = inject(TrialsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'recurring/trials/extend-a-trial',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Extend a trial',
      description: 'Give somebody more time to decide.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('extend-a-trial', this.flow.answers(), this.userId()),
    );
  }
}
