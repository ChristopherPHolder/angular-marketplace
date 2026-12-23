import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  QUOTE_STATUSES,
  Quote,
  QuoteStatus,
} from '@marketplace/entities/quote/model';

const WAY: readonly QuoteStatus[] = ['requested', 'offered', 'accepted'];

/** What there is to know about this quote. */
@Component({
  selector: 'quoting-negotiation-thread-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="quote().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (quote().conditions; as conditions) {
      <section>
        <h2>{{ 'Conditions' | text }}</h2>
        <p>{{ conditions }}</p>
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
export class NegotiationThreadPageStory {
  readonly quote = input.required<Quote>();

  protected readonly statuses = QUOTE_STATUSES;
  protected readonly way = WAY;
}
