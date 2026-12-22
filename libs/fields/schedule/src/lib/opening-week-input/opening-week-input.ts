import { Component, computed, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { Switch } from '@marketplace/design-system/switch';
import { TimePicker } from '@marketplace/design-system/time-picker';
import { ScheduleEntry, hasOverlap, weekOf } from '../schedule';
import { WeekdayPipe } from '../weekday-pipe';

/** Asks when a place is open, day by day: usually the same from Monday to Friday. */
@Component({
  selector: 'field-opening-week-input',
  imports: [Button, Switch, TextPipe, TimePicker, WeekdayPipe],
  templateUrl: './opening-week-input.html',
  styleUrl: './opening-week-input.scss',
})
export class OpeningWeekInput {
  readonly hours = input.required<readonly ScheduleEntry[]>();
  readonly hoursChange = output<readonly ScheduleEntry[]>();

  private readonly texts = inject(Texts);

  protected readonly language = computed(() => this.texts.language());
  protected readonly week = computed(() => weekOf(this.hours()));
  protected readonly isMixedUp = computed(() => hasOverlap(this.hours()));

  protected toggle(weekday: number): void {
    const others = this.except(weekday);
    const isOpen = others.length < this.hours().length;
    this.emit(isOpen ? others : [...others, { weekday, ...USUAL }]);
  }

  /** An emptied field is about to get another time, so it changes nothing yet. */
  protected change(time: ScheduleEntry, changes: Partial<ScheduleEntry>): void {
    if (Object.values(changes).includes('')) return;
    const hours = this.hours();
    this.emit(
      hours.map((one) => (one === time ? { ...one, ...changes } : one)),
    );
  }

  protected hasRoomForBreak([time]: readonly ScheduleEntry[]): boolean {
    return time?.starts < BREAK.ends && (time.ends ?? '') > BREAK.starts;
  }

  protected addBreak(time: ScheduleEntry): void {
    this.emit([
      ...this.except(time.weekday),
      { ...time, ends: BREAK.ends },
      { ...time, starts: BREAK.starts },
    ]);
  }

  protected closeBreak(hours: readonly ScheduleEntry[]): void {
    const { ends } = hours[hours.length - 1];
    this.emit([...this.except(hours[0].weekday), { ...hours[0], ends }]);
  }

  protected copyMonday(): void {
    const hours = this.hours();
    const monday = hours.filter(({ weekday }) => weekday === 1);
    const weekend = hours.filter(({ weekday }) => weekday > 5);
    const week = [1, 2, 3, 4, 5].flatMap((weekday) =>
      monday.map((time) => ({ ...time, weekday })),
    );
    this.emit([...week, ...weekend]);
  }

  private except(day: number): ScheduleEntry[] {
    return this.hours().filter(({ weekday }) => weekday !== day);
  }

  private emit(hours: readonly ScheduleEntry[]): void {
    this.hoursChange.emit(hours);
  }
}

/** What a day starts with, as most shops are open then. */
const USUAL = { starts: '09:00', ends: '18:00' };
/** It closes for the break, and opens again after it. */
const BREAK = { ends: '12:00', starts: '13:00' };
