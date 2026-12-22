import { Component, input, output } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { QuickFilter } from '../quick-filters-widget/quick-filters-widget';

/** Large areas for thumbs, with the number in front. */
@Component({
  selector: 'search-quick-filters-tiles',
  imports: [Field, NumberPipe, TextPipe],
  template: `<ul>
    @for (one of choices(); track one.name + one.value) {
      <li>
        <button
          type="button"
          [attr.aria-pressed]="one.isChosen"
          (click)="toggled.emit(one)"
        >
          <strong>{{ one.count | number }}</strong>
          <span>
            @if (one.attribute; as attribute) {
              <core-field
                surface="table-cell"
                [attribute]="attribute"
                [value]="one.value"
              />
            } @else {
              {{ one.label | text }}
            }
          </span>
        </button>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(45%, 9rem), 1fr));
      gap: calc(var(--space) * 3);
    }
    button {
      display: grid;
      gap: var(--space);
      inline-size: 100%;
      min-block-size: 72px;
      padding: calc(var(--space) * 3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }
    [aria-pressed='true'] {
      border-color: var(--color-primary);
      box-shadow: inset 0 0 0 1px var(--color-primary);
    }
    strong {
      font: 700 1.25rem / 1 var(--font-heading);
    }
  `,
})
export class QuickFiltersTiles {
  readonly choices = input.required<readonly QuickFilter[]>();
  readonly toggled = output<QuickFilter>();
}
