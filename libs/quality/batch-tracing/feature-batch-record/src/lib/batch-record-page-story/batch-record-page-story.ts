import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StockMovement } from '@marketplace/entities/stock-movement/model';

/** What there is to know about this stock movement. */
@Component({
  selector: 'quality-batch-record-page-story',
  imports: [TextPipe],
  template: `@if (stockMovement().reason; as reason) {
    <section>
      <h2>{{ 'Why' | text }}</h2>
      <p>{{ reason }}</p>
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
export class BatchRecordPageStory {
  readonly stockMovement = input.required<StockMovement>();
}
