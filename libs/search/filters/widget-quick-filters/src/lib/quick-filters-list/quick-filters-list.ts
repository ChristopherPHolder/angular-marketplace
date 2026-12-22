import { Component, input, output } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { QuickFilter } from '../quick-filters-widget/quick-filters-widget';

/** Below each other, to tick. */
@Component({
  selector: 'search-quick-filters-list',
  imports: [Checkbox, Field, NumberPipe, TextPipe],
  template: `<ul>
    @for (one of choices(); track one.name + one.value) {
      <li>
        <ds-checkbox
          [checked]="one.isChosen"
          (checkedChange)="toggled.emit(one)"
        >
          @if (one.attribute; as attribute) {
            <core-field
              surface="table-cell"
              [attribute]="attribute"
              [value]="one.value"
            />
          } @else {
            {{ one.label | text }}
          }
        </ds-checkbox>
        <small>{{ one.count | number }}</small>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-block-size: 44px;
      border-block-end: 1px solid var(--color-border);
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class QuickFiltersList {
  readonly choices = input.required<readonly QuickFilter[]>();
  readonly toggled = output<QuickFilter>();
}
