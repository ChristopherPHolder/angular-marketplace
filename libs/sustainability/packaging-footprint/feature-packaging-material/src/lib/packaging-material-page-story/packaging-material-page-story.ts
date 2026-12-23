import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Report } from '@marketplace/entities/report/model';

/** What there is to know about this report. */
@Component({
  selector: 'sustainability-packaging-material-page-story',
  imports: [TextPipe],
  template: `@if (report().summary; as summary) {
    <section>
      <h2>{{ 'What it shows' | text }}</h2>
      <p>{{ summary }}</p>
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
export class PackagingMaterialPageStory {
  readonly report = input.required<Report>();
}
