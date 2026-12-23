import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { Ticket as TicketPage } from '@marketplace/core/documents/ui';
import type { TicketDocument } from '@marketplace/core/documents/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import type { Ticket } from '@marketplace/entities/ticket/model';
import type { VenueEvent } from '@marketplace/entities/venue-event/model';

/** What goes over the counter: print them, or let somebody take a picture. */
@Component({
  selector: 'venues-sold-tickets',
  imports: [Button, NumberPipe, TextPipe, TicketPage],
  template: `
    <p role="status">
      {{ 'Sold: {count}' | text: { count: (tickets().length | number) } }}
    </p>
    <div class="actions">
      <button dsButton type="button" (click)="done.emit()">
        {{ 'Next customer' | text }}
      </button>
      <button dsButton type="button" variant="secondary" (click)="print()">
        {{ 'Print the tickets' | text }}
      </button>
    </div>
    <div class="tickets">
      @for (page of pages(); track page.code) {
        <core-ticket [document]="page" />
      }
    </div>
  `,
  styleUrl: './sold-tickets.scss',
})
export class SoldTickets {
  readonly event = input.required<VenueEvent>();
  readonly tickets = input.required<readonly Ticket[]>();
  readonly done = output<void>();

  private readonly texts = inject(Texts);
  private readonly printer = inject(DocumentPrinter);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly pages = computed(() =>
    this.tickets().map((ticket) => this.pageOf(ticket)),
  );

  protected print(): void {
    const pages = this.element.nativeElement.querySelector('.tickets');
    if (pages) this.printer.print(pages, this.event().title);
  }

  private pageOf(ticket: Ticket): TicketDocument {
    const { title, venueName, startsAt } = this.event();
    const say = (text: string) => this.texts.text(text);
    return {
      title,
      venue: venueName,
      date: startsAt,
      time: this.texts.day(startsAt, { hour: 'numeric', minute: '2-digit' }),
      holder: ticket.holderName ?? say('Whoever brings it'),
      facts: [
        { label: say('Where'), value: ticket.placeName },
        { label: say('Price group'), value: ticket.zoneName },
        ...(ticket.needsProof
          ? [{ label: say('Reduced'), value: say('Bring the proof with you.') }]
          : []),
      ],
      price: ticket.price,
      code: ticket.code ?? ticket.number,
    };
  }
}
