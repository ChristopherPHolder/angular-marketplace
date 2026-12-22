import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { Switch } from '@marketplace/design-system/switch';
import { TimePicker } from '@marketplace/design-system/time-picker';
import { OpeningHours } from '@marketplace/toolkit/dates';
import { hasOverlap, readOpeningHours, weekOf } from '../opening-hours';
import { WeekdayPipe } from '../weekday-pipe';

/** Opening hours in the sell form. */
@Component({
  selector: 'field-opening-hours-form-input',
  imports: [Button, Switch, TextPipe, TimePicker, WeekdayPipe],
  templateUrl: './opening-hours-form-input.html',
  styleUrl: './opening-hours-form-input.scss',
})
export class OpeningHoursFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly OpeningHours[] | undefined, unknown>(
    undefined,
    { transform: readOpeningHours },
  );
  readonly valueChange = output<readonly OpeningHours[] | undefined>();

  private readonly texts = inject(Texts);

  protected readonly language = computed(() => this.texts.language());
  protected readonly week = computed(() => weekOf(this.value() ?? []));
  protected readonly isMixedUp = computed(() => hasOverlap(this.value() ?? []));

  protected toggle(weekday: number): void {
    const others = this.except(weekday);
    const isOpen = others.length < (this.value()?.length ?? 0);
    this.emit(isOpen ? others : [...others, { weekday, ...USUAL }]);
  }

  /** An emptied field is about to get another time, so it changes nothing yet. */
  protected change(time: OpeningHours, changes: Partial<OpeningHours>): void {
    if (Object.values(changes).includes('')) return;
    const hours = this.value() ?? [];
    this.emit(
      hours.map((one) => (one === time ? { ...one, ...changes } : one)),
    );
  }

  protected hasRoomForBreak([time]: readonly OpeningHours[]): boolean {
    return time?.opens < BREAK.closes && time.closes > BREAK.opens;
  }

  protected addBreak(time: OpeningHours): void {
    this.emit([
      ...this.except(time.weekday),
      { ...time, closes: BREAK.closes },
      { ...time, opens: BREAK.opens },
    ]);
  }

  protected closeBreak(hours: readonly OpeningHours[]): void {
    const { closes } = hours[hours.length - 1];
    this.emit([...this.except(hours[0].weekday), { ...hours[0], closes }]);
  }

  protected copyMonday(): void {
    const hours = this.value() ?? [];
    const monday = hours.filter(({ weekday }) => weekday === 1);
    const weekend = hours.filter(({ weekday }) => weekday > 5);
    const week = [1, 2, 3, 4, 5].flatMap((weekday) =>
      monday.map((time) => ({ ...time, weekday })),
    );
    this.emit([...week, ...weekend]);
  }

  private except(day: number): OpeningHours[] {
    return (this.value() ?? []).filter(({ weekday }) => weekday !== day);
  }

  private emit(hours: readonly OpeningHours[]): void {
    this.valueChange.emit(readOpeningHours(hours));
  }
}

/** What a day starts with, as most shops are open then. */
const USUAL = { opens: '09:00', closes: '18:00' };
/** It closes for the break, and opens again after it. */
const BREAK = { closes: '12:00', opens: '13:00' };
