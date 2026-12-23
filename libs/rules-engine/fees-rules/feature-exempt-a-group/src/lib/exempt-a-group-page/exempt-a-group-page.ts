import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FeesRulesStore } from '@marketplace/rules-engine/fees-rules/data-access';
import { STEPS } from '../exempt-a-group-steps';

/** Spare somebody a fee, with a date it ends. */
@Component({
  selector: 'rules-engine-exempt-a-group-page',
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
  templateUrl: './exempt-a-group-page.html',
})
export class ExemptAGroupPage {
  private readonly store = inject(FeesRulesStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/fees-rules/exempt-a-group',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Exempt a group',
      description: 'Spare somebody a fee, with a date it ends.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('exempt-a-group', this.flow.answers()),
    );
  }
}
