import { Component, computed, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { WheelOfOffersChoice } from '../wheel-of-offers-choice';
import {
  WheelOfOffersOptions,
  readWheelOfOffersOptions,
} from '../wheel-of-offers-options';

/** Pick a slice of the wheel to see what it gives. */
@Component({
  selector: 'marketing-wheel-of-offers-widget',
  imports: [Radio, RadioOption, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-radio
      appearance="card"
      [label]="options.title | text"
      [value]="chosen()"
      (valueChange)="pick($event)"
    >
      @for (choice of choices(); track choice.id) {
        <ds-radio-option
          [value]="choice.id"
          [description]="choice.text | text"
          >{{ choice.name | text }}</ds-radio-option
        >
      }
    </ds-radio>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class WheelOfOffersWidget {
  private readonly widget = injectWidget<WheelOfOffersOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readWheelOfOffersOptions(this.widget.options);
  protected readonly choices = computed((): readonly WheelOfOffersChoice[] =>
    this.options.rows.map(({ name, text }) => ({ id: name, name, text })),
  );
  protected readonly chosen = linkedSignal(() => this.choices()[0]?.id ?? '');

  protected pick(id: string): void {
    this.chosen.set(id);
  }
}
