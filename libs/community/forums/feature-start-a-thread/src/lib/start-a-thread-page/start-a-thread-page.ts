import { Component, inject, input, signal } from '@angular/core';
import { ForumsStore } from '@marketplace/community/forums/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { conversationDraftFrom } from '../conversation-draft';
import { STEPS } from '../start-a-thread-steps';

/** Look first whether somebody asked it before. */
@Component({
  selector: 'community-start-a-thread-page',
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
  templateUrl: './start-a-thread-page.html',
})
export class StartAThreadPage {
  private readonly store = inject(ForumsStore);
  private readonly session = inject(Session);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'community/forums/start-a-thread',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Start a thread',
      description: 'Look first whether somebody asked it before.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = conversationDraftFrom(this.flow.answers(), {
        listingId: this.listingId() ?? '',
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.start(draft);
      this.createdId.set(id);
    });
  }
}
