import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CONVERSATION_KIND_OPTIONS,
  Conversation,
} from '@marketplace/entities/conversation/model';

import { ConversationTitlePipe } from '../conversation-title-pipe';

/** All conversations as one table for paper, with sums below. */
@Component({
  selector: 'entity-conversation-list-sheet',
  imports: [ConversationTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './conversation-list-sheet.html',
  styleUrl: './conversation-list-sheet.scss',
})
export class ConversationListSheet {
  readonly conversations = input.required<readonly Conversation[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.conversations();
    return {
      unread: all.reduce((total, one) => total + (one.unread ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CONVERSATION_KIND_OPTIONS = CONVERSATION_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
