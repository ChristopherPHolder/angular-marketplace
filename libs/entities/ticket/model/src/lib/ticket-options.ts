/** One of a few answers. The label is in English, for the `text` pipe. */
export interface TicketOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type TicketStatus =
  | 'reserved'
  | 'valid'
  | 'offered'
  | 'inside'
  | 'outside'
  | 'cancelled';

/** In the order things usually go. */
export const TICKET_STATUSES: readonly TicketOption<TicketStatus>[] = [
  { value: 'reserved', label: 'Held for a moment', tone: 'warning' },
  { value: 'valid', label: 'Valid', tone: 'success' },
  { value: 'offered', label: 'For resale', tone: 'primary' },
  { value: 'inside', label: 'Inside', tone: 'success' },
  { value: 'outside', label: 'Went out', tone: 'neutral' },
  { value: 'cancelled', label: 'Cancelled', tone: 'danger' },
];

export type TicketChannel = 'online' | 'door' | 'guest' | 'season';

export const TICKET_CHANNEL_OPTIONS: readonly TicketOption<TicketChannel>[] = [
  { value: 'online', label: 'Online', tone: 'primary' },
  { value: 'door', label: 'At the door', tone: 'warning' },
  { value: 'guest', label: 'Guest list', tone: 'success' },
  { value: 'season', label: 'Season ticket', tone: 'neutral' },
];

export type TicketPaidWith = 'cash' | 'card';

export const TICKET_PAID_WITH_OPTIONS: readonly TicketOption<TicketPaidWith>[] =
  [
    { value: 'cash', label: 'Cash', tone: 'neutral' },
    { value: 'card', label: 'Card', tone: 'neutral' },
  ];

/** How to show an answer: `ticketOption(TICKET_STATUSES, ticket.status)`. */
export function ticketOption<Value extends string>(
  options: readonly TicketOption<Value>[],
  value: Value,
): TicketOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
