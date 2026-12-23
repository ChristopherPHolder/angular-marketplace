import { Component, inject, input, model } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** One of a few ways to get something done. */
export interface PricedOption {
  readonly value: string;
  readonly label: string;
  /** Who it is for, or what it means. */
  readonly text: string;
  readonly price: number;
}

/** A few ways side by side, each with its price. One of them is chosen. */
@Component({
  selector: 'services-priced-choice',
  imports: [AmountPipe, TextPipe],
  template: `
    <fieldset>
      <legend>{{ label() | text }}</legend>
      @for (option of options(); track option.value) {
        <label>
          <input
            type="radio"
            [name]="name"
            [value]="option.value"
            [checked]="option.value === value()"
            (change)="value.set(option.value)"
          />
          <span class="name">{{ option.label | text }}</span>
          <span class="price"
            ><strong>{{ option.price | amount: 'money' }}</strong>
            @if (per()) {
              {{ per() | text }}
            }
          </span>
          <span class="text">{{ option.text | text }}</span>
        </label>
      }
    </fieldset>
  `,
  styleUrl: './priced-choice.scss',
})
export class PricedChoice {
  /** What somebody chooses, for people who can't see that it is a choice. */
  readonly label = input.required<string>();
  readonly options = input.required<readonly PricedOption[]>();
  /** Behind each price, such as "a month". */
  readonly per = input('');
  readonly value = model.required<string>();

  protected readonly name = inject(UniqueIds).next('priced-choice');
}
