import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { Input } from '@marketplace/design-system/input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { TimePicker } from '@marketplace/design-system/time-picker';
import {
  ScheduleEntry,
  WEEKDAYS,
  nameOfWeekday,
  readSchedule,
} from '../schedule';
import { WeekdayPipe } from '../weekday-pipe';

/** Schedule in the sell form. */
@Component({
  selector: 'field-schedule-form-input',
  imports: [Button, Input, Select, TextPipe, TimePicker, WeekdayPipe],
  templateUrl: './schedule-form-input.html',
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
      container-type: inline-size;
    }
    .entry {
      display: grid;
      gap: calc(var(--space) * 2);
      inline-size: 100%;
    }
    .time {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }

    @container (min-width: 640px) {
      .entry {
        grid-template-columns: 9em auto 1fr auto;
        align-items: center;
      }
    }
  `,
})
export class ScheduleFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly ScheduleEntry[] | undefined, unknown>(
    undefined,
    { transform: readSchedule },
  );
  readonly valueChange = output<readonly ScheduleEntry[] | undefined>();

  private readonly texts = inject(Texts);

  protected readonly language = computed(() => this.texts.language());
  protected readonly weekdays = computed<SelectOption[]>(() =>
    WEEKDAYS.map((day) => ({
      value: String(day),
      label: nameOfWeekday(day, this.texts.language()),
    })),
  );

  /** The next time is usually at the same hour, a day later. */
  protected add(): void {
    const entries = this.value() ?? [];
    const last = entries.at(-1);
    const next = last
      ? { ...last, weekday: (last.weekday % 7) + 1 }
      : { weekday: 1, starts: '18:00' };
    this.valueChange.emit([...entries, next]);
  }

  protected change(index: number, changes: Partial<ScheduleEntry>): void {
    this.valueChange.emit(
      readSchedule(
        this.value()?.map((entry, at) =>
          at === index ? { ...entry, ...changes } : entry,
        ),
      ),
    );
  }

  protected remove(index: number): void {
    this.valueChange.emit(
      readSchedule(this.value()?.filter((_, at) => at !== index)),
    );
  }
}
