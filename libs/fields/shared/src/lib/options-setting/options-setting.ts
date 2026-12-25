import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { TagInput } from '@marketplace/design-system/tag-input';

/** The words an attribute can be, written one after the other. */
@Component({
  selector: 'field-options-setting',
  imports: [FormField, TagInput, TextPipe],
  template: `
    <ds-form-field [label]="label() | text" [help]="help() | text">
      <ds-tag-input
        [label]="label() | text"
        [removeLabel]="'Remove' | text"
        [maxLength]="maxLength()"
        [value]="value() ?? []"
        (valueChange)="changed.emit($event)"
      />
    </ds-form-field>
  `,
})
export class OptionsSetting {
  readonly label = input.required<string>();
  readonly help = input('');
  readonly value = input<readonly string[]>();
  readonly maxLength = input<number>();
  readonly changed = output<readonly string[]>();
}
