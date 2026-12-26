import { KindViews } from '@marketplace/core/kinds/util';
import {
  Conversation,
  CONVERSATION_KIND,
} from '@marketplace/entities/conversation/model';
import { ConversationHighlight } from './conversation-highlight/conversation-highlight';
import { ConversationInside } from './conversation-inside/conversation-inside';

/** What only conversations have, for the views and pages that all kinds share. */
export const CONVERSATION_VIEWS: KindViews<Conversation> = {
  kind: CONVERSATION_KIND,
  highlight: ConversationHighlight,
  inside: ConversationInside,
};
