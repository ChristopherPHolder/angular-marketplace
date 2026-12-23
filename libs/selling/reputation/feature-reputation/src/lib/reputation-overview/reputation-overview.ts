import { Component, computed, inject, input } from '@angular/core';
import { HorizontalBarChart, LineChart } from '@marketplace/core/charts/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Rating } from '@marketplace/design-system/rating';
import { Stat } from '@marketplace/design-system/stat';
import { Review } from '@marketplace/entities/review/model';
import { Seller } from '@marketplace/entities/seller/model';
import {
  GOOD_RATING,
  fiveStarsUntil,
  reputationFrom,
  reviewsByMonth,
} from '@marketplace/selling/reputation/util';

const MONTHS = 12;

/** The average, how it came about and where it is going. */
@Component({
  selector: 'selling-reputation-overview',
  imports: [HorizontalBarChart, LineChart, NumberPipe, Rating, Stat, TextPipe],
  templateUrl: './reputation-overview.html',
  styleUrl: './reputation-overview.scss',
})
export class ReputationOverview {
  private readonly texts = inject(Texts);

  readonly reviews = input.required<readonly Review[]>();
  readonly seller = input<Seller>();
  readonly now = input.required<Date>();

  protected readonly goal = GOOD_RATING;
  protected readonly reputation = computed(() =>
    reputationFrom(this.reviews()),
  );
  protected readonly missing = computed(() =>
    fiveStarsUntil(GOOD_RATING, this.reputation()),
  );
  protected readonly answered = computed(() =>
    this.texts.number(this.reputation().answered, {
      style: 'percent',
      maximumFractionDigits: 0,
    }),
  );
  protected readonly stars = computed(() =>
    this.reputation().stars.map(({ stars, count }) => ({
      label: '★'.repeat(stars),
      value: count,
    })),
  );
  private readonly byMonth = computed(() =>
    reviewsByMonth(this.reviews(), MONTHS, this.now()),
  );
  protected readonly months = computed(() =>
    this.byMonth().map(({ from }) => this.texts.day(from, { month: 'short' })),
  );
  protected readonly trend = computed(() => [
    {
      name: this.texts.text('Average rating'),
      values: this.byMonth().map(({ average }) => average),
    },
  ]);
}
