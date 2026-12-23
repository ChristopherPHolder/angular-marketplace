import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Conversation } from '@marketplace/entities/conversation/model';

import { ConversationBoard } from '../conversation-board/conversation-board';
import { ConversationMonth } from '../conversation-month/conversation-month';
import { ConversationTimeline } from '../conversation-timeline/conversation-timeline';
import { ConversationComparison } from '../conversation-comparison/conversation-comparison';
import { ConversationBreakdown } from '../conversation-breakdown/conversation-breakdown';
import { ConversationListSheet } from '../conversation-list-sheet/conversation-list-sheet';
import { ConversationBulk } from '../conversation-bulk/conversation-bulk';

/** The conversations of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-conversation-ways',
  imports: [
    ConversationBoard,
    ConversationBreakdown,
    ConversationBulk,
    ConversationComparison,
    ConversationListSheet,
    ConversationMonth,
    ConversationTimeline,
    TextPipe,
  ],
  templateUrl: './conversation-ways.html',
  styleUrl: './conversation-ways.scss',
})
export class ConversationWays {
  readonly conversations = input.required<readonly Conversation[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Conversation['status'];
  }>();

  protected readonly way = signal('list');
}
