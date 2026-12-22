import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { hasColours, readGrade, scaleOf } from '../grade';

/** Grade in the sell form. */
@Component({
  selector: 'field-grade-form-input',
  imports: [Radio, RadioOption, Select, TextPipe],
  templateUrl: './grade-form-input.html',
})
export class GradeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readGrade,
  });
  readonly valueChange = output<string | undefined>();

  protected readonly isColoured = computed(() =>
    hasColours(this.attribute().settings),
  );
  protected readonly scale = computed(() => scaleOf(this.attribute()));
  protected readonly classes = computed<readonly SelectOption[]>(() =>
    this.scale().map((grade) => ({ value: grade, label: grade })),
  );
}
