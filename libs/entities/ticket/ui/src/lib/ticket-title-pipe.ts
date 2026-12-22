import { Pipe, PipeTransform } from '@angular/core';
import { Ticket, ticketTitle } from '@marketplace/entities/ticket/model';

/** What it is called: `{{ ticket | ticketTitle }}`. Nothing while there is none. */
@Pipe({ name: 'ticketTitle' })
export class TicketTitlePipe implements PipeTransform {
  transform(ticket: Ticket | null | undefined): string {
    return ticket ? ticketTitle(ticket) : '';
  }
}
