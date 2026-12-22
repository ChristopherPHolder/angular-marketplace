import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ExcerptPipe } from '../excerpt-pipe';
import { readLongText } from '../long-text';

/** Long text next to other listings. */
@Component({
  selector: 'field-long-text-comparison-cell',
  imports: [ExcerptPipe],
  template: `
    @if (value(); as text) {
      <p [title]="text">{{ text | excerpt: 200 }}</p>
    }
  `,
  styles: `
    p {
      margin: 0;
      min-inline-size: 16em;
    }
  `,
})
export class LongTextComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readLongText,
  });
}
