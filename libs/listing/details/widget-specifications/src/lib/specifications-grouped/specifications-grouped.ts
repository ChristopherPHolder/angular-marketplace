import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeGroup } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A box for each group. */
@Component({
  selector: 'listing-specifications-grouped',
  imports: [Field, TextPipe],
  templateUrl: './specifications-grouped.html',
  styles: `
    dl {
      margin: 0;
    }
    div {
      display: grid;
      grid-template-columns: minmax(7rem, 2fr) 3fr;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 2) 0;
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
    }
    h3 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.0625rem var(--font-heading);
    }
    .boxes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
      gap: calc(var(--space) * 5);
      padding: 0;
      border: 0;
    }
    section {
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
  `,
})
export class SpecificationsGrouped {
  readonly groups = input.required<readonly AttributeGroup[]>();
}
