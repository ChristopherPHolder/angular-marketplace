import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RuleLibraryStore } from '@marketplace/rules-engine/rule-library/data-access';
import { STEPS } from '../use-a-template-steps';

/** Fill in the blanks and have a working rule. */
@Component({
  selector: 'rules-engine-use-a-template-page',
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
  templateUrl: './use-a-template-page.html',
})
export class UseATemplatePage {
  private readonly store = inject(RuleLibraryStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/rule-library/use-a-template',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Use a template',
      description: 'Fill in the blanks and have a working rule.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('use-a-template', this.flow.answers()),
    );
  }
}
