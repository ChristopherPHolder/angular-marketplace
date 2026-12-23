import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  DOCUMENT_STATUSES,
  Document,
  DocumentStatus,
} from '@marketplace/entities/document/model';

const WAY: readonly DocumentStatus[] = ['draft', 'review', 'final'];

/** What there is to know about this document. */
@Component({
  selector: 'trust-safety-statement-of-reasons-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="document().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (document().summary; as summary) {
      <section>
        <h2>{{ 'In short' | text }}</h2>
        <p>{{ summary }}</p>
      </section>
    }
    @if (document().text; as text) {
      <section>
        <h2>{{ 'Text' | text }}</h2>
        <p>{{ text }}</p>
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
export class StatementOfReasonsPageStory {
  readonly document = input.required<Document>();

  protected readonly statuses = DOCUMENT_STATUSES;
  protected readonly way = WAY;
}
