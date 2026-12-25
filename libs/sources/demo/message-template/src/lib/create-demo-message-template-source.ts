import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  MESSAGE_TEMPLATE_KIND,
  messageProblem,
  MessageTemplate,
  MessageTemplateDraft,
} from '@marketplace/entities/message-template/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import {
  MessageTemplateRecord,
  makeMessageTemplates,
} from './make-message-templates';

/** Messages that live in memory. What people change stays until the server stops. */
export function createDemoMessageTemplateSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<MessageTemplate, MessageTemplateDraft> {
  const demo = connection.market(market);

  const settle = (item: MessageTemplateRecord): MessageTemplate => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(
    MESSAGE_TEMPLATE_KIND,
    makeMessageTemplates,
    settle,
  );

  return demoSource<
    MessageTemplate,
    MessageTemplateDraft,
    MessageTemplateRecord
  >({
    kind: MESSAGE_TEMPLATE_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      sent: 0,
      opened: 0,
      clicked: 0,
      updatedAt: now,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),

    problem: (after) => messageProblem(after),
  });
}
