import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StatementsOfReasonsStore } from '@marketplace/trust-safety/statements-of-reasons/data-access';
import { STEPS } from '../template-a-statement-steps';

/** Good wording written once saves time later. */
@Component({
  selector: 'trust-safety-template-a-statement-page',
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
  templateUrl: './template-a-statement-page.html',
})
export class TemplateAStatementPage {
  private readonly store = inject(StatementsOfReasonsStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/statements-of-reasons/template-a-statement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Template a statement',
      description: 'Good wording written once saves time later.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('template-a-statement', this.flow.answers()),
    );
  }
}
