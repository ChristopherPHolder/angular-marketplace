import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StatementsOfReasonsStore } from '@marketplace/trust-safety/statements-of-reasons/data-access';
import { STEPS } from '../write-a-statement-steps';

/** State the facts and the rule, in words the person understands. */
@Component({
  selector: 'trust-safety-write-a-statement-page',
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
  templateUrl: './write-a-statement-page.html',
})
export class WriteAStatementPage {
  private readonly store = inject(StatementsOfReasonsStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/statements-of-reasons/write-a-statement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a statement',
      description:
        'State the facts and the rule, in words the person understands.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-a-statement', this.flow.answers()),
    );
  }
}
