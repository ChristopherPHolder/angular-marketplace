import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EligibilityStore } from '@marketplace/rules-engine/eligibility/data-access';
import { STEPS } from '../define-who-qualifies-steps';

/** Say who gets in, in words a colleague can check. */
@Component({
  selector: 'rules-engine-define-who-qualifies-page',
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
  templateUrl: './define-who-qualifies-page.html',
})
export class DefineWhoQualifiesPage {
  private readonly store = inject(EligibilityStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rules-engine/eligibility/define-who-qualifies',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Define who qualifies',
      description: 'Say who gets in, in words a colleague can check.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'define-who-qualifies',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
