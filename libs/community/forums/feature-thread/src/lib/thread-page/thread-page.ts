import { Component, computed, inject } from '@angular/core';
import { ForumsStore } from '@marketplace/community/forums/data-access';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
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
import { ThreadPageFacts } from '../thread-page-facts/thread-page-facts';
import { ThreadPageStory } from '../thread-page-story/thread-page-story';

const ACTIONS: readonly MenuAction[] = [
  { name: 'report.start', label: 'Report it', icon: 'flag' },
];

/** Read along, or say something. */
@Component({
  selector: 'community-thread-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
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
    ThreadPageFacts,
    ThreadPageStory,
  ],
  templateUrl: './thread-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ThreadPage {
  private readonly store = inject(ForumsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly conversation = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly actions = ACTIONS;

  protected readonly steps = computed(() =>
    this.conversation.hasValue()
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
        title: conversation ? conversationTitle(conversation) : 'Thread',
        description: 'Read along, or say something.',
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
