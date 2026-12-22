import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Ticket } from './ticket';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_TICKET_SORT = '-bookedAt';

/** The words one is found by. */
export function ticketWords(ticket: Ticket): string {
  return [
    ticket.number,
    ticket.code,
    ticket.holderName,
    ticket.placeName,
    ticket.eventName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectTickets(
  tickets: readonly Ticket[],
  {
    text = '',
    sort = STANDARD_TICKET_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Ticket> {
  const { items, total } = searchWithin(
    tickets,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: ticketWords, values: (ticket) => ({ ...ticket }), pageSize },
  );
  return { items, total, page, pageSize };
}
