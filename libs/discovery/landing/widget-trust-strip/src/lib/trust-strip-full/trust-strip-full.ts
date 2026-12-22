import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { TrustStripTopic } from '../trust-strip-options';

/** Headings with their texts, in two columns where there is room. */
@Component({
  selector: 'discovery-trust-strip-full',
  imports: [TextPipe],
  template: `<div class="topics">
    @for (topic of topics(); track $index) {
      <section>
        <h3>{{ topic.title | text }}</h3>
        <p>{{ topic.text | text }}</p>
      </section>
    }
  </div>`,
  styles: `
    h3 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.0625rem / 1.3 var(--font-heading);
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    section {
      break-inside: avoid;
      padding-block-end: calc(var(--space) * 5);
    }
    @container (width >= 44rem) {
      .topics {
        columns: 2;
        column-gap: calc(var(--space) * 10);
      }
    }
  `,
})
export class TrustStripFull {
  readonly topics = input.required<readonly TrustStripTopic[]>();
}
