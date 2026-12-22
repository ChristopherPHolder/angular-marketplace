import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readYear } from '../year';
import { YearsAgoPipe } from '../years-ago-pipe';

/** Year on the page of a listing. */
@Component({
  selector: 'field-year-display',
  imports: [YearsAgoPipe],
  template: `
    @if (value(); as year) {
      {{ year }} <span class="ago">({{ year | yearsAgo }})</span>
    }
  `,
  styles: `
    .ago {
      color: var(--color-text-muted);
    }
  `,
})
export class YearDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readYear,
  });
}
