import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { toggleItem } from '@marketplace/toolkit/collections';
import { WEEKDAYS } from '../opening-hours';
import { WeekdayPipe } from '../weekday-pipe';

/** Beside the search results: on which days people have time. */
@Component({
  selector: 'field-opening-hours-filter',
  imports: [Chip, ChipGroup, TextPipe, WeekdayPipe],
  template: `
    <ds-chip-group [label]="attribute().label | text">
      @for (day of weekdays; track day) {
        <ds-chip
          selectable
          [selected]="value().includes(day.toString())"
          (selectedChange)="toggle(day)"
          >{{ day | weekday: 'short' }}</ds-chip
        >
      }
    </ds-chip-group>
  `,
})
export class OpeningHoursFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly weekdays = WEEKDAYS;

  protected toggle(day: number): void {
    const days = [...toggleItem(this.value(), String(day))].sort();
    this.valueChange.emit(days.length ? days : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
