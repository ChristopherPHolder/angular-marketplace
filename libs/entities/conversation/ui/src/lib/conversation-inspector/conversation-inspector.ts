import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Conversation } from '@marketplace/entities/conversation/model';

import { ConversationDetailPanel } from '../conversation-detail-panel/conversation-detail-panel';
import { ConversationPrintSheet } from '../conversation-print-sheet/conversation-print-sheet';
import { ConversationQuickEdit } from '../conversation-quick-edit/conversation-quick-edit';
import { ConversationActivity } from '../conversation-activity/conversation-activity';
import { ConversationFlow } from '../conversation-flow/conversation-flow';

/** More ways to look at one conversation. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-conversation-inspector',
  imports: [
    ConversationActivity,
    ConversationDetailPanel,
    ConversationFlow,
    ConversationPrintSheet,
    ConversationQuickEdit,
    TextPipe,
  ],
  templateUrl: './conversation-inspector.html',
  styleUrl: './conversation-inspector.scss',
})
export class ConversationInspector {
  readonly conversation = input.required<Conversation>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Conversation>>();

  protected readonly way = signal('');
}
