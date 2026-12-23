import {
  ConversationCard,
  ConversationHighlight,
  ConversationInspector,
  ConversationLabel,
  ConversationRow,
  ConversationTile,
  ConversationWays,
} from '@marketplace/entities/conversation/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws conversations. */
export const conversationViews: RecordViews = {
  input: 'conversation',
  inputs: 'conversations',
  ways: ConversationWays,
  row: ConversationRow,
  card: ConversationCard,
  label: ConversationLabel,
  inspector: ConversationInspector,
  looks: [
    ConversationLabel,
    ConversationHighlight,
    ConversationCard,
    ConversationTile,
  ],
};
