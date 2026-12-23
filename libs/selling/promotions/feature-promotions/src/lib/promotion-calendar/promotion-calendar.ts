import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Promotion } from '@marketplace/entities/promotion/model';
import { placeOnDays } from '@marketplace/selling/promotions/util';
import { Day, addDays } from '@marketplace/toolkit/dates';

const WEEK = 7;

/** Which promotions run in the next weeks, one bar each, so gaps and doubles show. */
@Component({
  selector: 'selling-promotion-calendar',
  imports: [TextPipe],
  templateUrl: './promotion-calendar.html',
  styleUrl: './promotion-calendar.scss',
})
export class PromotionCalendar {
  private readonly texts = inject(Texts);

  readonly promotions = input.required<readonly Promotion[]>();
  readonly today = input.required<Day>();
  readonly weeks = input(6);

  protected readonly starts = computed(() =>
    Array.from({ length: this.weeks() }, (_, week) =>
      this.texts.day(addDays(this.today(), week * WEEK)),
    ),
  );
  protected readonly rows = computed(() =>
    placeOnDays(this.promotions(), this.today(), this.weeks() * WEEK).map(
      (placed) => ({
        ...placed,
        days: this.texts.days(
          placed.promotion.startsAt,
          placed.promotion.endsAt,
        ),
      }),
    ),
  );
}
