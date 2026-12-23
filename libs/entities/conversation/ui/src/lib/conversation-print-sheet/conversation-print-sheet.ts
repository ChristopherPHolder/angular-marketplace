import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CONVERSATION_KIND_OPTIONS,
  Conversation,
} from '@marketplace/entities/conversation/model';

import { ConversationLabel } from '../conversation-label/conversation-label';
import { ConversationTitlePipe } from '../conversation-title-pipe';

/** One conversation on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-conversation-print-sheet',
  imports: [
    ConversationLabel,
    ConversationTitlePipe,
    DatePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './conversation-print-sheet.html',
  styleUrl: './conversation-print-sheet.scss',
})
export class ConversationPrintSheet {
  readonly conversation = input.required<Conversation>();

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
