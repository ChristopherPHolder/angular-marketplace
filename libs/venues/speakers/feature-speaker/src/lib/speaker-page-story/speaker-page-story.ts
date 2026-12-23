import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  VENUE_EVENT_STATUSES,
  VenueEvent,
  VenueEventStatus,
} from '@marketplace/entities/venue-event/model';

const WAY: readonly VenueEventStatus[] = [
  'draft',
  'announced',
  'on-sale',
  'over',
];

/** What there is to know about this event. */
@Component({
  selector: 'venues-speaker-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="venueEvent().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (venueEvent().description; as description) {
      <section>
        <h2>{{ 'What happens' | text }}</h2>
        <p>{{ description }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class SpeakerPageStory {
  readonly venueEvent = input.required<VenueEvent>();

  protected readonly statuses = VENUE_EVENT_STATUSES;
  protected readonly way = WAY;
}
