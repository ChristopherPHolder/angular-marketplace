import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RuleLibraryStore } from '@marketplace/rules-engine/rule-library/data-access';
import { STEPS } from '../publish-a-rule-template-steps';

/** Share a rule that proved itself. */
@Component({
  selector: 'rules-engine-publish-a-rule-template-page',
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
  templateUrl: './publish-a-rule-template-page.html',
})
export class PublishARuleTemplatePage {
  private readonly store = inject(RuleLibraryStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/rule-library/publish-a-rule-template',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Publish a rule template',
      description: 'Share a rule that proved itself.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('publish-a-rule-template', this.flow.answers()),
    );
  }
}
