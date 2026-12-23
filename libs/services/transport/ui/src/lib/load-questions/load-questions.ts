import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Switch } from '@marketplace/design-system/switch';
import { TransportChoice } from '@marketplace/services/transport/util';

type Load = Pick<TransportChoice, 'kilograms' | 'canRoll' | 'hasStairs'>;

const HEAVIEST = 40_000;

/** How heavy it is, and what it takes to load it. */
@Component({
  selector: 'services-load-questions',
  imports: [FormField, NumberInput, Switch, TextPipe],
  template: `
    <ds-form-field [label]="'How heavy is it?' | text" note="kg">
      <ds-number-input
        [min]="1"
        [max]="heaviest"
        [step]="load().kilograms < 100 ? 5 : 50"
        [value]="load().kilograms"
        [decreaseLabel]="'Less' | text"
        [increaseLabel]="'More' | text"
        (valueChange)="setWeight($event)"
      />
    </ds-form-field>
    <ds-switch
      [checked]="load().canRoll"
      (checkedChange)="changed.emit({ canRoll: $event })"
      >{{ 'It rolls by itself' | text }}</ds-switch
    >
    <ds-switch
      [checked]="load().hasStairs"
      (checkedChange)="changed.emit({ hasStairs: $event })"
      >{{ 'There are stairs on the way' | text }}</ds-switch
    >
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
      justify-items: start;
    }
  `,
})
export class LoadQuestions {
  readonly load = input.required<Load>();
  readonly changed = output<Partial<Load>>();

  protected readonly heaviest = HEAVIEST;

  protected setWeight(kilograms: number | null): void {
    // Halfway through typing there is no weight yet.
    if (kilograms && kilograms > 0) this.changed.emit({ kilograms });
  }
}
