import { Component, input, model } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Image } from '@marketplace/design-system/image';
import { NumberInput } from '@marketplace/design-system/number-input';
import { OrderLine } from '@marketplace/entities/order/model';
import { ReturnedQuantities } from '@marketplace/orders/returns/util';

/** What goes back, and how many of it. */
@Component({
  selector: 'orders-return-lines',
  imports: [Checkbox, Image, MoneyPipe, NumberInput, TextPipe],
  template: `<ul>
    @for (line of lines(); track $index) {
      @let count = quantities()[$index] ?? 0;
      <li [class.chosen]="count > 0">
        <ds-checkbox
          [label]="line.listingName"
          [checked]="count > 0"
          (checkedChange)="setQuantity($index, $event ? line.quantity : 0)"
        />
        <ds-image ratio="1" alt="" [src]="line.picture?.src" />
        <div>
          <span>{{ line.listingName }}</span>
          <span class="muted">{{ line.price | money }}</span>
        </div>
        @if (count && line.quantity > 1) {
          <ds-number-input
            [label]="'How many go back' | text"
            [decreaseLabel]="'One less' | text"
            [increaseLabel]="'One more' | text"
            [min]="1"
            [max]="line.quantity"
            [value]="count"
            (valueChange)="setQuantity($index, $event ?? 1)"
          />
        }
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
      padding: calc(var(--space) * 3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
    .chosen {
      border-color: var(--color-primary);
    }
    ds-image {
      flex: 0 0 3.5rem;
    }
    div {
      display: grid;
      flex: 1 1 10rem;
      overflow-wrap: anywhere;
    }
    .muted {
      color: var(--color-text-muted);
    }
  `,
})
export class ReturnLines {
  readonly lines = input.required<readonly OrderLine[]>();
  /** One number for every line. */
  readonly quantities = model.required<ReturnedQuantities>();

  protected setQuantity(at: number, quantity: number): void {
    this.quantities.update((all) => all.with(at, quantity));
  }
}
