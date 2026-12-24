import { Component, computed, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeWithValue } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon, isIconName } from '@marketplace/design-system/icon';

/** Every fact in a chip of its own, with an icon or its label where the answer alone says too little. */
@Component({
  selector: 'listing-key-facts-chips',
  imports: [Field, Icon, TextPipe],
  template: `<ul>
    @for (fact of chips(); track fact.attribute.name) {
      <li>
        @if (fact.icon; as icon) {
          <ds-icon [name]="icon" [size]="16" />
        }
        <span [class.unseen]="!fact.isLabelled"
          >{{ fact.attribute.label | text }}:</span
        >
        <core-field
          surface="table-cell"
          [attribute]="fact.attribute"
          [value]="fact.value"
        />
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 1.5);
      padding: calc(var(--space) * 1.5) calc(var(--space) * 2.5);
      border: 1px solid var(--color-border);
      border-radius: calc(var(--radius) / 2);
      font-size: 0.875rem;
    }
    .unseen {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `,
})
export class KeyFactsChips {
  readonly facts = input.required<readonly AttributeWithValue[]>();
  /** The names of those that say what they are. */
  readonly labelled = input<readonly string[]>([]);

  protected readonly chips = computed(() =>
    this.facts().map(({ attribute, value }) => ({
      attribute,
      value,
      icon:
        attribute.icon && isIconName(attribute.icon)
          ? attribute.icon
          : undefined,
      isLabelled: this.labelled().includes(attribute.name),
    })),
  );
}
