import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { KnowledgeStore } from '@marketplace/helpdesk/knowledge/data-access';
import { articleDraftFrom } from '../article-draft';
import { STEPS } from '../draft-an-article-steps';

/** Write down an answer so nobody has to ask again. */
@Component({
  selector: 'helpdesk-draft-an-article-page',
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
  templateUrl: './draft-an-article-page.html',
})
export class DraftAnArticlePage {
  private readonly store = inject(KnowledgeStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'helpdesk/knowledge/draft-an-article',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Draft an article',
      description: 'Write down an answer so nobody has to ask again.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = articleDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
