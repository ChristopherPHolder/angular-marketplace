import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { readSingleChoice } from '../single-choice';

/** In the sell form. A few options are all in sight, many are in a list. */
@Component({
  selector: 'field-single-choice-form-input',
  imports: [Radio, RadioOption, Select, TextPipe],
  template: `
    @if (options().length <= few) {
      <ds-radio
        [label]="attribute().label | text"
        [required]="attribute().required ?? false"
        [value]="value() ?? ''"
        (valueChange)="valueChange.emit($event)"
      >
        @for (option of options(); track option.value) {
          <ds-radio-option [value]="option.value">{{
            option.label
          }}</ds-radio-option>
        }
      </ds-radio>
    } @else {
      <select
        dsSelect
        [attr.aria-label]="attribute().label | text"
        [placeholder]="'Choose one' | text"
        [required]="attribute().required ?? false"
        [options]="options()"
        [value]="value() ?? ''"
        (valueChange)="valueChange.emit($event || undefined)"
      ></select>
    }
  `,
})
export class SingleChoiceFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSingleChoice,
  });
  readonly valueChange = output<string | undefined>();

  private readonly texts = inject(Texts);

  protected readonly few = 5;
  /** A choice the market took away since is still what the seller said. */
  protected readonly options = computed<SelectOption[]>(() => {
    const options = this.attribute().options ?? [];
    const chosen = this.value();
    const all =
      chosen && !options.includes(chosen) ? [...options, chosen] : options;
    return all.map((option) => ({
      value: option,
      label: this.texts.text(option),
    }));
  });
}
