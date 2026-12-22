import { Component, booleanAttribute, inject, input } from '@angular/core';
import { Radio } from '../radio/radio';

let nextId = 0;

/** One of the options of a `ds-radio`. Its content is its name. */
@Component({
  selector: 'ds-radio-option',
  template: `
    <label>
      <input
        type="radio"
        [name]="radio.groupName()"
        [value]="value()"
        [disabled]="disabled() || radio.disabled()"
        [checked]="radio.value() === value()"
        [attr.aria-describedby]="description() ? descriptionId : null"
        (change)="radio.value.set(value())"
      />
      <span class="name"><ng-content /></span>
      <ng-content select="[slot=end]" />
    </label>
    @if (description(); as text) {
      <p [id]="descriptionId">{{ text }}</p>
    }
  `,
  styleUrl: './radio-option.scss',
  host: {
    '[class.card]': 'radio.appearance() === "card"',
    '[class.invalid]': 'radio.looksInvalid()',
  },
})
export class RadioOption {
  readonly value = input.required<string>();
  readonly description = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly radio = inject(Radio);
  protected readonly descriptionId = `ds-radio-option-${nextId++}`;
}
