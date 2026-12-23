import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Till } from '@marketplace/entities/till/model';

/** What there is to know about this till. */
@Component({
  selector: 'stores-till-page-story',
  imports: [TextPipe],
  template: `@if (till().note; as note) {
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
export class TillPageStory {
  readonly till = input.required<Till>();
}
