import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { readYesOrNo } from '../yes-or-no';

/** In the sell form. Two answers instead of one box to tick, so "no" and "forgotten" differ. */
@Component({
  selector: 'field-yes-or-no-form-input',
  imports: [Radio, RadioOption, TextPipe],
  template: `
    <ds-radio
      orientation="horizontal"
      [label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [value]="answer()"
      (valueChange)="valueChange.emit($event === 'yes')"
    >
      <ds-radio-option value="yes">{{ 'Yes' | text }}</ds-radio-option>
      <ds-radio-option value="no">{{ 'No' | text }}</ds-radio-option>
    </ds-radio>
  `,
})
export class YesOrNoFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean | undefined, unknown>(undefined, {
    transform: readYesOrNo,
  });
  readonly valueChange = output<boolean | undefined>();

  protected readonly answer = computed(() => {
    const value = this.value();
    return value === undefined ? '' : value ? 'yes' : 'no';
  });
}
