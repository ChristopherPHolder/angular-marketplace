import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Document } from '@marketplace/entities/document/model';

/** What there is to know about this document. */
@Component({
  selector: 'organization-standing-instruction-page-story',
  imports: [TextPipe],
  template: `@if (document().summary; as summary) {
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
export class StandingInstructionPageStory {
  readonly document = input.required<Document>();
}
