import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { MessageTemplate } from './message-template';
import { wordsOfBlocks } from '@marketplace/core/editor/util';

/** From the start, unless asked otherwise. */
export const STANDARD_MESSAGE_TEMPLATE_SORT = 'name';

/** The words one is found by. */
export function messageTemplateWords(messageTemplate: MessageTemplate): string {
  return [
    messageTemplate.name,
    messageTemplate.subject,
    messageTemplate.topic,
    wordsOfBlocks(messageTemplate.blocks),
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectMessageTemplates(
  messageTemplates: readonly MessageTemplate[],
  {
    text = '',
    sort = STANDARD_MESSAGE_TEMPLATE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<MessageTemplate> {
  const { items, total } = searchWithin(
    messageTemplates,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: messageTemplateWords,
      values: (messageTemplate) => ({ ...messageTemplate }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
