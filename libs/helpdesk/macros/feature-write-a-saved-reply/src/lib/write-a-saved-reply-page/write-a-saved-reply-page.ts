import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { MacrosStore } from '@marketplace/helpdesk/macros/data-access';
import { messageTemplateDraftFrom } from '../message-template-draft';
import { STEPS } from '../write-a-saved-reply-steps';

/** Turn an answer you keep typing into one click. */
@Component({
  selector: 'helpdesk-write-a-saved-reply-page',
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
  templateUrl: './write-a-saved-reply-page.html',
})
export class WriteASavedReplyPage {
  private readonly store = inject(MacrosStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'helpdesk/macros/write-a-saved-reply',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Write a saved reply',
      description: 'Turn an answer you keep typing into one click.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = messageTemplateDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
