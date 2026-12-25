import { KindViews } from '@marketplace/core/kinds/util';
import {
  MessageTemplate,
  MESSAGE_TEMPLATE_KIND,
} from '@marketplace/entities/message-template/model';
import { MessageTemplateHighlight } from './message-template-highlight/message-template-highlight';

/** What only messages have, for the views and pages that all kinds share. */
export const MESSAGE_TEMPLATE_VIEWS: KindViews<MessageTemplate> = {
  kind: MESSAGE_TEMPLATE_KIND,
  highlight: MessageTemplateHighlight,
};
