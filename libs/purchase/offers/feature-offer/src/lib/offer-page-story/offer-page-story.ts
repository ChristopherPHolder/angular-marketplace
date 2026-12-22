import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  OFFER_STATUSES,
  Offer,
  OfferStatus,
} from '@marketplace/entities/offer/model';

const WAY: readonly OfferStatus[] = ['open', 'countered', 'accepted', 'paid'];

/** What there is to know about this offer. */
@Component({
  selector: 'purchase-offer-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="offer().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (offer().message; as message) {
      <section>
        <h2>{{ 'Message' | text }}</h2>
        <p>{{ message }}</p>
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
export class OfferPageStory {
  readonly offer = input.required<Offer>();

  protected readonly statuses = OFFER_STATUSES;
  protected readonly way = WAY;
}
