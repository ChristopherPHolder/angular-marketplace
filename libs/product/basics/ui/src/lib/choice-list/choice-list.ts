import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Choice } from '@marketplace/product/basics/util';

/** All of them with what there is to say about each. */
@Component({
  selector: 'product-choice-list',
  imports: [Radio, RadioOption, TextPipe],
  template: `<ds-radio
    appearance="card"
    [label]="label() | text"
    [value]="chosen()"
    (valueChange)="picked.emit($event)"
  >
    @for (choice of choices(); track choice.id) {
      <ds-radio-option [value]="choice.id" [description]="choice.text">{{
        choice.name
      }}</ds-radio-option>
    }
  </ds-radio>`,
})
export class ChoiceList {
  /** What it is about, for people who only hear it. */
  readonly label = input.required<string>();
  readonly choices = input.required<readonly Choice[]>();
  readonly chosen = input.required<string>();
  readonly picked = output<string>();
}
