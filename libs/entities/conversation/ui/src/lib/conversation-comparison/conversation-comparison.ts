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

/** Up to four conversations next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-conversation-comparison',
  imports: [ConversationTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './conversation-comparison.html',
  styleUrl: './conversation-comparison.scss',
})
export class ConversationComparison {
  readonly conversations = input.required<readonly Conversation[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.conversations()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.conversations().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    unread: [...this.compared()].sort(
      (a, b) => (b.unread ?? 0) - (a.unread ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Conversation): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CONVERSATION_KIND_OPTIONS = CONVERSATION_KIND_OPTIONS;
}
