import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { readGrade, scaleOf } from '../grade';

/** Grade in the sell form. */
@Component({
  selector: 'field-grade-form-input',
  imports: [Radio, RadioOption, TextPipe],
  template: `
    <ds-radio
      appearance="card"
      [label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [value]="value() ?? ''"
      (valueChange)="valueChange.emit($event)"
    >
      @for (grade of scale(); track grade) {
        <ds-radio-option
          [value]="grade"
          [description]="
            $first
              ? ('The best there is' | text)
              : $last
                ? ('The lowest one' | text)
                : undefined
          "
          >{{ grade | text }}</ds-radio-option
        >
      }
    </ds-radio>
  `,
})
export class GradeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });
  readonly valueChange = output<string | undefined>();

  protected readonly scale = computed(() => scaleOf(this.attribute()));
}
