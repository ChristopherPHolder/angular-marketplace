import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Ticket } from '@marketplace/entities/ticket/model';
import { TicketTitlePipe } from '@marketplace/entities/ticket/ui';

/** Tells one of the tickets from the others. */
@Component({
  selector: 'venues-tickets-for-resale-page-item',
  imports: [Icon, TicketTitlePipe],
  template: `<span class="mark"><ds-icon name="receipt" [size]="20" /></span>
    <div>
      <strong>{{ ticket() | ticketTitle }}</strong>
      <small>
        <span>{{ ticket().eventName }}</span>
        @if (ticket().seasonId) {
          <span>{{ ticket().seasonName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class TicketsForResalePageItem {
  readonly ticket = input.required<Ticket>();
}
