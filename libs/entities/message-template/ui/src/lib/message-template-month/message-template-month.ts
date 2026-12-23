import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { MessageTemplate } from '@marketplace/entities/message-template/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** Messages on a calendar, one month at a time, by changed. */
@Component({
  selector: 'entity-message-template-month',
  imports: [
    DatePipe,
    MarketLink,
    MessageTemplateTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './message-template-month.html',
  styleUrl: './message-template-month.scss',
})
export class MessageTemplateMonth {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  /** How many months from the first one that has something. */
  private readonly offset = signal(0);
  private readonly start = computed(() => {
    const dates = this.messageTemplates().flatMap((one) =>
      one.updatedAt ? [one.updatedAt] : [],
    );
    return dates.sort().at(-1) ?? '2026-01-01';
  });
  protected readonly first = computed(() => {
    const [year, month] = this.start().split('-').map(Number);
    return new Date(Date.UTC(year, month - 1 + this.offset(), 1)).toISOString();
  });
  protected readonly days = computed(() => {
    const first = new Date(this.first());
    const month = first.getUTCMonth();
    const from = Date.UTC(
      first.getUTCFullYear(),
      month,
      1 - ((first.getUTCDay() + 6) % 7),
    );
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(from + index * 86_400_000);
      const key = day.toISOString().slice(0, 10);
      return {
        key,
        number: day.getUTCDate(),
        isInMonth: day.getUTCMonth() === month,
        all: this.messageTemplates().filter((one) =>
          one.updatedAt?.startsWith(key),
        ),
      };
    });
  });
  protected readonly inMonth = computed(() =>
    this.days().reduce(
      (count, day) => count + (day.isInMonth ? day.all.length : 0),
      0,
    ),
  );

  protected turn(months: number): void {
    this.offset.update((offset) => offset + months);
  }
}
