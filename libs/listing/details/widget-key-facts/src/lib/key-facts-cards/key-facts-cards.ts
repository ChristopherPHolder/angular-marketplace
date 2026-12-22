import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeWithValue } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Large values in boxes, for the numbers people compare. */
@Component({
  selector: 'listing-key-facts-cards',
  imports: [Field, TextPipe],
  template: `<dl>
    @for (fact of facts(); track fact.attribute.name) {
      <div>
        <dt>{{ fact.attribute.label | text }}</dt>
        <dd>
          <core-field
            surface="table-cell"
            [attribute]="fact.attribute"
            [value]="fact.value"
          />
        </dd>
      </div>
    }
  </dl>`,
  styles: `
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
      gap: calc(var(--space) * 3);
      margin: 0;
    }
    div {
      display: flex;
      flex-direction: column-reverse;
      padding: calc(var(--space) * 4);
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: var(--shadow);
    }
    dt {
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
    dd {
      margin: 0;
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
  `,
})
export class KeyFactsCards {
  readonly facts = input.required<readonly AttributeWithValue[]>();
}
