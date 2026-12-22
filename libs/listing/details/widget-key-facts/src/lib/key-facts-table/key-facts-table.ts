import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeWithValue } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Name and value on one line each. */
@Component({
  selector: 'listing-key-facts-table',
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
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
      text-align: end;
      font-weight: 600;
    }
  `,
})
export class KeyFactsTable {
  readonly facts = input.required<readonly AttributeWithValue[]>();
}
