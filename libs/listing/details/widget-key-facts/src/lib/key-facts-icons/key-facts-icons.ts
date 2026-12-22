import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeWithValue } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';

/** A row of facts with a mark in front, to take in at a glance. */
@Component({
  selector: 'listing-key-facts-icons',
  imports: [Field, Icon, TextPipe],
  template: `<ul>
    @for (fact of facts(); track fact.attribute.name) {
      <li>
        <ds-icon name="check" />
        <span>{{ fact.attribute.label | text }}</span>
        <strong
          ><core-field [attribute]="fact.attribute" [value]="fact.value"
        /></strong>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: auto 1fr;
      column-gap: calc(var(--space) * 2);
      align-items: center;
    }
    ds-icon {
      grid-row: span 2;
      color: var(--color-primary);
    }
    span {
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
  `,
})
export class KeyFactsIcons {
  readonly facts = input.required<readonly AttributeWithValue[]>();
}
