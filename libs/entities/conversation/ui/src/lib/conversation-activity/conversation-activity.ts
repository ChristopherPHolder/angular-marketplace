import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Conversation } from '@marketplace/entities/conversation/model';

import { ConversationTitlePipe } from '../conversation-title-pipe';

/** What happened to one conversation and what is still ahead, from its dates. */
@Component({
  selector: 'entity-conversation-activity',
  imports: [ConversationTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './conversation-activity.html',
  styleUrl: './conversation-activity.scss',
})
export class ConversationActivity {
  readonly conversation = input.required<Conversation>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Last message', at: this.conversation().lastMessageAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
