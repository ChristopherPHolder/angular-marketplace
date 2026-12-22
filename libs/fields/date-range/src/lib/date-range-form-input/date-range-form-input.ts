import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DateRangePicker } from '@marketplace/design-system/date-range-picker';
import { DayRange } from '@marketplace/toolkit/dates';
import { readDateRange } from '../date-range';

/** Date range in the sell form. */
@Component({
  selector: 'field-date-range-form-input',
  imports: [DateRangePicker, TextPipe],
  template: `
    <ds-date-range-picker
      [label]="attribute().label | text"
      [fromLabel]="'From' | text"
      [toLabel]="'To' | text"
      [openLabel]="'Open the calendar' | text"
      [previousLabel]="'Previous month' | text"
      [nextLabel]="'Next month' | text"
      [language]="language()"
      [required]="attribute().required ?? false"
      [value]="value() ?? null"
      (valueChange)="valueChange.emit($event ?? undefined)"
    />
  `,
})
export class DateRangeFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<DayRange | undefined, unknown>(undefined, {
    transform: readDateRange,
  });
  readonly valueChange = output<DayRange | undefined>();

  private readonly texts = inject(Texts);

  protected readonly language = computed(() => this.texts.language());
}
