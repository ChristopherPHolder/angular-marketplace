import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Form } from '@marketplace/entities/form/model';

/** What there is to know about this form. */
@Component({
  selector: 'seller-relations-seller-application-page-story',
  imports: [TextPipe],
  template: `@if (form().intro; as intro) {
      <section>
        <h2>{{ 'Introduction' | text }}</h2>
        <p>{{ intro }}</p>
      </section>
    }
    <section>
      <h2>{{ 'After sending' | text }}</h2>
      <p>{{ form().thanks }}</p>
    </section> `,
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
export class SellerApplicationPageStory {
  readonly form = input.required<Form>();
}
