import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DatePicker } from '@marketplace/design-system/date-picker';
import { Day } from '@marketplace/toolkit/dates';
import { readDate } from '../date';

/** Date in the sell form. */
@Component({
  selector: 'field-date-form-input',
  imports: [DatePicker, TextPipe],
  template: `
    <ds-date-picker
      [label]="attribute().label | text"
      [openLabel]="'Open the calendar' | text"
      [previousLabel]="'Previous month' | text"
      [nextLabel]="'Next month' | text"
      [language]="language()"
      [required]="attribute().required ?? false"
      [value]="value() ?? ''"
      (valueChange)="valueChange.emit($event || undefined)"
    />
  `,
})
export class DateFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Day | undefined, unknown>(undefined, {
    transform: readDate,
  });
  readonly valueChange = output<Day | undefined>();

  private readonly texts = inject(Texts);

  protected readonly language = computed(() => this.texts.language());
}
