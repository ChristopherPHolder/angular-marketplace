import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { CONDITIONS, Condition } from '@marketplace/services/valuation/util';

const MEANINGS: Readonly<Record<Condition, string>> = {
  'like-new': 'Nobody would see that it was used',
  good: 'Everything works, with small marks',
  used: 'It works, and one can see its age',
  'needs-work': 'Something has to be repaired first',
};

/** In what shape it is, in words two people understand the same way. */
@Component({
  selector: 'services-condition-choice',
  imports: [FormField, Radio, RadioOption, TextPipe],
  template: `
    <ds-form-field [label]="'In what shape is it?' | text">
      <ds-radio
        appearance="card"
        [value]="condition()"
        (valueChange)="choose($event)"
      >
        @for (one of conditions; track one.value) {
          <ds-radio-option
            [value]="one.value"
            [description]="one.meaning | text"
            >{{ one.label | text }}</ds-radio-option
          >
        }
      </ds-radio>
    </ds-form-field>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ConditionChoice {
  readonly condition = input.required<Condition>();
  readonly changed = output<Condition>();

  protected readonly conditions = CONDITIONS.map((one) => ({
    ...one,
    meaning: MEANINGS[one.value],
  }));

  protected choose(value: string): void {
    const chosen = CONDITIONS.find((one) => one.value === value);
    if (chosen) this.changed.emit(chosen.value);
  }
}
