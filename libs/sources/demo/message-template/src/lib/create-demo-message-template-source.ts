import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { MessageTemplateSource } from '@marketplace/entities/message-template/contract';
import {
  MessageTemplate,
  MessageTemplateDraft,
  canMessageTemplateBecome,
  messageTemplateTitle,
  selectMessageTemplates,
  messageProblem,
} from '@marketplace/entities/message-template/model';

import {
  MessageTemplateRecord,
  makeMessageTemplates,
} from './make-message-templates';

/** Messages that live in memory. What people change stays until the server stops. */
export function createDemoMessageTemplateSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): MessageTemplateSource {
  const demo = connection.market(market);

  const settle = (item: MessageTemplateRecord): MessageTemplate => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<MessageTemplate>(
    'message-template',
    messageTemplateTitle,
    (start, chance) => makeMessageTemplates(start, chance).map(settle),
  );

  return demoSource<
    MessageTemplate,
    MessageTemplateDraft,
    MessageTemplateRecord
  >({
    label: 'message',
    table,
    select: selectMessageTemplates,
    begin: (draft, id) => ({
      status: 'draft',
      sent: 0,
      opened: 0,
      clicked: 0,
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canMessageTemplateBecome,
    problem: (after) => messageProblem(after),
  });
}
