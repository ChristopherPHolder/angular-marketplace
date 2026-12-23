import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/rules-engine/home/data-access';
import { STEPS } from '../clone-a-rule-set-steps';

/** Begin from a set that works, and adjust from there. */
@Component({
  selector: 'rules-engine-clone-a-rule-set-page',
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
  templateUrl: './clone-a-rule-set-page.html',
})
export class CloneARuleSetPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/home/clone-a-rule-set',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Clone a rule set',
      description: 'Begin from a set that works, and adjust from there.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('clone-a-rule-set', this.flow.answers()),
    );
  }
}
