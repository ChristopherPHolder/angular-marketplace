import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { KnowledgeStore } from '@marketplace/helpdesk/knowledge/data-access';
import { STEPS } from '../flag-an-outdated-article-steps';

/** Tell the editors that a text is no longer right. */
@Component({
  selector: 'helpdesk-flag-an-outdated-article-page',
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
  templateUrl: './flag-an-outdated-article-page.html',
})
export class FlagAnOutdatedArticlePage {
  private readonly store = inject(KnowledgeStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'helpdesk/knowledge/flag-an-outdated-article',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Flag an outdated article',
      description: 'Tell the editors that a text is no longer right.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'flag-an-outdated-article',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
