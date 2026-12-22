import { Component, computed, input } from '@angular/core';
import {
  AttributeValues,
  cardAttributes,
} from '@marketplace/core/catalog/util';
import { ListingType } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Field } from '../field/field';

/** The few facts that matter most, on a listing card. */
@Component({
  selector: 'core-card-attributes',
  imports: [Field, TextPipe],
  template: `
    <ul>
      @for (entry of attributes(); track entry.attribute.name) {
        <li>
          <span class="label">{{ entry.attribute.label | text }}:</span>
          <core-field
            surface="card-label"
            [attribute]="entry.attribute"
            [value]="entry.value"
          />
        </li>
      }
    </ul>
  `,
  styles: `
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space, 4px) calc(var(--space, 4px) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
      color: var(--color-text-muted);
    }

    /* A card shows "82 m²"; what it is about is read out. */
    .label {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `,
})
export class CardAttributes {
  readonly type = input.required<ListingType>();
  readonly values = input.required<AttributeValues>();
  readonly limit = input(3);

  protected readonly attributes = computed(() =>
    cardAttributes(this.type(), this.values(), this.limit()),
  );
}
