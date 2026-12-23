import { Component, input, signal } from '@angular/core';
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

/** Everything about one conversation beside a list, in groups that fold. */
@Component({
  selector: 'entity-conversation-detail-panel',
  imports: [ConversationTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './conversation-detail-panel.html',
  styleUrl: './conversation-detail-panel.scss',
})
export class ConversationDetailPanel {
  readonly conversation = input.required<Conversation>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CONVERSATION_KIND_OPTIONS = CONVERSATION_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.conversation().id);
    this.copied.set(true);
  }
}
