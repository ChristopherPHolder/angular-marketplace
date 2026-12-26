import { Component, computed, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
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
  imports: [Radio, RadioOption, TextPipe, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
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
      </ds-radio></ng-template
    ></core-widget-frame
  >`,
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
