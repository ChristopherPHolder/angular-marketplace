import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BoxesStore } from '@marketplace/recurring/boxes/data-access';
import { STEPS } from '../plan-a-box-edition-steps';

/** Choose the theme and contents of the next box. */
@Component({
  selector: 'recurring-plan-a-box-edition-page',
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
  templateUrl: './plan-a-box-edition-page.html',
})
export class PlanABoxEditionPage {
  private readonly store = inject(BoxesStore);

  protected readonly flow = injectFormFlow(
    'recurring/boxes/plan-a-box-edition',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan a box edition',
      description: 'Choose the theme and contents of the next box.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-a-box-edition', this.flow.answers()),
    );
  }
}
