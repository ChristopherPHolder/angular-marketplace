import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { TimePicker } from '@marketplace/design-system/time-picker';
import { readTime } from '../time';

/** Time in the sell form. */
@Component({
  selector: 'field-time-form-input',
  imports: [TextPipe, TimePicker],
  template: `
    <ds-time-picker
      [label]="attribute().label | text"
      [locale]="language()"
      [step]="1"
      [required]="attribute().required ?? false"
      [value]="value() ?? ''"
      (valueChange)="valueChange.emit($event || undefined)"
    />
  `,
})
export class TimeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readTime,
  });
  readonly valueChange = output<string | undefined>();

  private readonly texts = inject(Texts);

  protected readonly language = computed(() => this.texts.language());
}
