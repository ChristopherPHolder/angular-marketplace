import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
  Conversation,
} from '@marketplace/entities/conversation/model';

/** How many conversations there are of each kind and what they add up to. */
@Component({
  selector: 'entity-conversation-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './conversation-breakdown.html',
  styleUrl: './conversation-breakdown.scss',
})
export class ConversationBreakdown {
  readonly conversations = input.required<readonly Conversation[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? CONVERSATION_STATUSES : CONVERSATION_KIND_OPTIONS;
    const all = this.conversations();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.unread ?? 0), 0),
      };
    });
  });
}
