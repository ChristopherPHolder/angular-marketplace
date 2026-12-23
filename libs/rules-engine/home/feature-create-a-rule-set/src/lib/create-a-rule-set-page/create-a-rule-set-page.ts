import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/rules-engine/home/data-access';
import { STEPS } from '../create-a-rule-set-steps';

/** Start a set for one decision the market has to make. */
@Component({
  selector: 'rules-engine-create-a-rule-set-page',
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
  templateUrl: './create-a-rule-set-page.html',
})
export class CreateARuleSetPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/home/create-a-rule-set',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a rule set',
      description: 'Start a set for one decision the market has to make.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-a-rule-set', this.flow.answers()),
    );
  }
}
