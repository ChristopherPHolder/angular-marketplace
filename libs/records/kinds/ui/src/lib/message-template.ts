import {
  MessageTemplateCard,
  MessageTemplateHighlight,
  MessageTemplateInspector,
  MessageTemplateLabel,
  MessageTemplateRow,
  MessageTemplateTile,
  MessageTemplateWays,
} from '@marketplace/entities/message-template/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws messages. */
export const messageTemplateViews: RecordViews = {
  input: 'messageTemplate',
  inputs: 'messageTemplates',
  ways: MessageTemplateWays,
  row: MessageTemplateRow,
  card: MessageTemplateCard,
  label: MessageTemplateLabel,
  inspector: MessageTemplateInspector,
  looks: [
    MessageTemplateLabel,
    MessageTemplateHighlight,
    MessageTemplateCard,
    MessageTemplateTile,
  ],
};
