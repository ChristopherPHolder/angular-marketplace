import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
  Conversation,
} from '@marketplace/entities/conversation/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConversationTitlePipe } from '../conversation-title-pipe';

/** Conversations in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-conversation-board',
  imports: [ConversationTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './conversation-board.html',
  styleUrl: './conversation-board.scss',
})
export class ConversationBoard {
  readonly conversations = input.required<readonly Conversation[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CONVERSATION_STATUSES.map((status) => {
      const all = this.conversations().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.unread ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CONVERSATION_KIND_OPTIONS = CONVERSATION_KIND_OPTIONS;
}
