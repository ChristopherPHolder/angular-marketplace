import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Supplier } from '@marketplace/entities/supplier/model';

/** What there is to know about this supplier. */
@Component({
  selector: 'facilities-contractor-profile-page-story',
  imports: [TextPipe],
  template: `@if (supplier().note; as note) {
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
export class ContractorProfilePageStory {
  readonly supplier = input.required<Supplier>();
}
