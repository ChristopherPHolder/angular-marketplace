import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeWithValue } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** The facts beside each other to take in at a glance, or as a table to read. */
@Component({
  selector: 'listing-key-facts-list',
  imports: [Field, TextPipe],
  template: `<dl>
    @for (fact of facts(); track fact.attribute.name) {
      <div>
        <dt>{{ fact.attribute.label | text }}</dt>
        <dd>
          <core-field
            [surface]="
              fact.attribute.type === 'yes-or-no' ? 'display' : 'table-cell'
            "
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
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
      font-weight: 600;
    }
    :host(.icons) {
      /* Nothing below them to line up with. */
      --figures: start;

      dl {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
        gap: calc(var(--space) * 4);
      }
      dt {
        font-size: 0.8125rem;
      }
    }
    /* What they are is small, and the answer large. */
    :host(.figures) {
      --figures: start;

      dl {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(9rem, 42%), 1fr));
        gap: calc(var(--space) * 6) calc(var(--space) * 5);
        padding-block: calc(var(--space) * 6);
        border-block: 1px solid var(--color-border);
      }
      dt {
        font-size: 0.875rem;
      }
      dd {
        margin-block-start: calc(var(--space) * 1);
        font: 600 clamp(1.25rem, 1rem + 0.9cqi, 1.5rem) / 1.15
          var(--font-heading);
        letter-spacing: -0.02em;
        overflow-wrap: anywhere;
      }
    }
    :host(.table) {
      div {
        display: flex;
        justify-content: space-between;
        gap: calc(var(--space) * 4);
        padding-block: calc(var(--space) * 2);
        border-block-end: 1px solid var(--color-border);
      }
      dd {
        text-align: end;
      }
    }
  `,
  host: { '[class]': 'look()' },
})
export class KeyFactsList {
  readonly facts = input.required<readonly AttributeWithValue[]>();
  readonly look = input<'icons' | 'table' | 'figures'>('icons');
}
