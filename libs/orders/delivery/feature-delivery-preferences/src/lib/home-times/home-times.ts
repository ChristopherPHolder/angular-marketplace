import { Component, computed, inject, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  DAY_PARTS,
  DayPart,
  toggleAtHome,
} from '@marketplace/orders/delivery/util';

const PART_NAMES: Readonly<Record<DayPart, string>> = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
};
/** A Monday. Only its name matters. */
const MONDAY = Date.UTC(2026, 0, 5);
const WEEKDAYS = [1, 2, 3, 4, 5, 6];

/** A week to tap on: when is somebody at home? */
@Component({
  selector: 'orders-home-times',
  imports: [TextPipe],
  template: `<table>
    <caption>
      {{
        'When is somebody at home?' | text
      }}
    </caption>
    <thead>
      <tr>
        <td></td>
        @for (part of parts; track part) {
          <th scope="col">{{ partNames[part] | text }}</th>
        }
      </tr>
    </thead>
    <tbody>
      @for (day of days(); track day.weekday) {
        <tr>
          <th scope="row">{{ day.name }}</th>
          @for (part of parts; track part) {
            @let isOn = atHome().includes(day.weekday + '-' + part);
            <td>
              <button
                type="button"
                [attr.aria-pressed]="isOn"
                [attr.aria-label]="day.name + ', ' + (partNames[part] | text)"
                (click)="toggle(day.weekday, part)"
              >
                {{ isOn ? '✓' : '' }}
              </button>
            </td>
          }
        </tr>
      }
    </tbody>
  </table>`,
  styleUrl: './home-times.scss',
})
export class HomeTimes {
  private readonly texts = inject(Texts);

  /** Such as `1-morning` for the mornings of Mondays. */
  readonly atHome = model<readonly string[]>([]);

  protected readonly parts = DAY_PARTS;
  protected readonly partNames = PART_NAMES;
  protected readonly days = computed(() => {
    const names = new Intl.DateTimeFormat(this.texts.language(), {
      weekday: 'long',
      timeZone: 'UTC',
    });
    return WEEKDAYS.map((weekday) => ({
      weekday,
      name: names.format(MONDAY + (weekday - 1) * 86_400_000),
    }));
  });

  protected toggle(weekday: number, part: DayPart): void {
    this.atHome.update((all) => toggleAtHome(all, weekday, part));
  }
}
