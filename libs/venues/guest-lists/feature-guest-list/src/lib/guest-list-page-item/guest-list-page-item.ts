import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { VenueEventTitlePipe } from '@marketplace/entities/venue-event/ui';

/** Tells one of the events from the others. */
@Component({
  selector: 'venues-guest-list-page-item',
  imports: [Image, VenueEventTitlePipe],
  template: `<ds-image [src]="venueEvent().picture?.src" alt="" />
    <div>
      <strong>{{ venueEvent() | venueEventTitle }}</strong>
      <small>
        <span>{{ venueEvent().venueName }}</span>
        @if (venueEvent().managerId) {
          <span>{{ venueEvent().managerName }}</span>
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
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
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
export class GuestListPageItem {
  readonly venueEvent = input.required<VenueEvent>();
}
