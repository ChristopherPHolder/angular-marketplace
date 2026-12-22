import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Booking } from '@marketplace/entities/booking/model';
import { ViewingsProgress } from '@marketplace/listing/viewings/ui';

/** What there is to know about this booking. */
@Component({
  selector: 'listing-viewing-page-story',
  imports: [TextPipe, ViewingsProgress],
  template: `<listing-viewings-progress [status]="booking().status" />
    @if (booking().note; as note) {
      <section>
        <h2>{{ 'Note' | text }}</h2>
        <p>{{ note }}</p>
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
export class ViewingPageStory {
  readonly booking = input.required<Booking>();
}
