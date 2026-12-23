import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Conversation,
  ConversationStatus,
  conversationTitle,
} from '@marketplace/entities/conversation/model';
import {
  ConversationInspector,
  ConversationLabel,
  ConversationTile,
  ConversationTitlePipe,
} from '@marketplace/entities/conversation/ui';
import { LiveChatStore } from '@marketplace/helpdesk/live-chat/data-access';
import { ChatTranscriptPageFacts } from '../chat-transcript-page-facts/chat-transcript-page-facts';
import { ChatTranscriptPageStory } from '../chat-transcript-page-story/chat-transcript-page-story';

/** Everything written in one chat. */
@Component({
  selector: 'helpdesk-chat-transcript-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ChatTranscriptPageFacts,
    ChatTranscriptPageStory,
    ConversationInspector,
    ConversationLabel,
    ConversationTile,
    ConversationTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './chat-transcript-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ChatTranscriptPage {
  private readonly store = inject(LiveChatStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('helpdesk.live-chat.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly conversation = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.conversation.hasValue() &&
    this.permissions.can('helpdesk.live-chat.manage')
      ? this.store.steps(this.conversation.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const conversation = this.conversation.hasValue()
        ? this.conversation.value()
        : undefined;
      return {
        title: conversation
          ? conversationTitle(conversation)
          : 'Chat transcript',
        description: 'Everything written in one chat.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: ConversationStatus): Promise<void> {
    const conversation = this.conversation.value();
    if (!conversation) return;
    await this.moving.run(async () =>
      this.conversation.set(await this.store.move(conversation, status)),
    );
  }
  protected async save(changes: Partial<Conversation>): Promise<void> {
    const conversation = this.conversation.value();
    if (!conversation) return;
    await this.saving.run(async () =>
      this.conversation.set(await this.store.change(conversation.id, changes)),
    );
  }
}
