import {
  TicketCard,
  TicketHighlight,
  TicketInspector,
  TicketLabel,
  TicketRow,
  TicketWays,
} from '@marketplace/entities/ticket/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws tickets. */
export const ticketViews: RecordViews = {
  input: 'ticket',
  inputs: 'tickets',
  ways: TicketWays,
  row: TicketRow,
  card: TicketCard,
  label: TicketLabel,
  inspector: TicketInspector,
  looks: [TicketLabel, TicketHighlight, TicketCard],
};
