import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DecisionLogStore } from '@marketplace/rules-engine/decision-log/data-access';
import { STEPS } from '../flag-a-wrong-decision-steps';

/** Say when the machine got it wrong. */
@Component({
  selector: 'rules-engine-flag-a-wrong-decision-page',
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
  templateUrl: './flag-a-wrong-decision-page.html',
})
export class FlagAWrongDecisionPage {
  private readonly store = inject(DecisionLogStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/decision-log/flag-a-wrong-decision',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Flag a wrong decision',
      description: 'Say when the machine got it wrong.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('flag-a-wrong-decision', this.flow.answers()),
    );
  }
}
