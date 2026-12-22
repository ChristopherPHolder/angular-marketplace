import { Component, input, output } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Slider } from '@marketplace/design-system/slider';

/** A number people can change, and how far. */
export interface PlayedNumber<Name extends string = string> {
  readonly name: Name;
  readonly label: string;
  /** `money`, `%` or a word such as `months`. */
  readonly unit: string;
  readonly min: number;
  readonly max: number;
  readonly step: number;
}

/** Sliders to play with numbers, for calculators that answer at once. */
@Component({
  selector: 'core-number-play',
  imports: [AmountPipe, Slider, TextPipe],
  template: `
    @for (field of fields(); track field.name) {
      <div>
        <span>{{ field.label | text }}</span>
        <output>{{ values()[field.name] | amount: field.unit }}</output>
        <ds-slider
          [label]="field.label | text"
          [min]="field.min"
          [max]="field.max"
          [step]="field.step"
          [value]="values()[field.name]"
          (valueChange)="changed.emit({ name: field.name, value: $event })"
        />
      </div>
    }
  `,
  styles: `
    :host {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 4);
    }

    div {
      display: grid;
      grid-template-columns: 1fr auto;
      column-gap: calc(var(--space) * 3);
    }

    output {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    ds-slider {
      grid-column: 1 / -1;
    }
  `,
})
export class NumberPlay<Name extends string = string> {
  readonly fields = input.required<readonly PlayedNumber<Name>[]>();
  readonly values = input.required<Readonly<Record<Name, number>>>();
  readonly changed = output<{ readonly name: Name; readonly value: number }>();
}
