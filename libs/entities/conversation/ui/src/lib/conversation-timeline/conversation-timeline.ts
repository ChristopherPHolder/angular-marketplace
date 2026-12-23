import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CONVERSATION_KIND_OPTIONS,
  Conversation,
} from '@marketplace/entities/conversation/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConversationTitlePipe } from '../conversation-title-pipe';

/** Conversations in the order of last message, month by month. */
@Component({
  selector: 'entity-conversation-timeline',
  imports: [ConversationTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './conversation-timeline.html',
  styleUrl: './conversation-timeline.scss',
})
export class ConversationTimeline {
  readonly conversations = input.required<readonly Conversation[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.conversations()
      .filter((one) => one.lastMessageAt)
      .sort((a, b) =>
        (a.lastMessageAt ?? '').localeCompare(b.lastMessageAt ?? ''),
      );
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Conversation[]>();
    for (const one of dated) {
      const month = (one.lastMessageAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CONVERSATION_KIND_OPTIONS = CONVERSATION_KIND_OPTIONS;
}
