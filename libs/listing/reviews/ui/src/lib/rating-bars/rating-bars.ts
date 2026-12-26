import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { ReviewSummary } from '@marketplace/listing/reviews/util';

/** How many gave how many stars. Pressing a number leads to what they wrote. */
@Component({
  selector: 'listing-rating-bars',
  imports: [Icon, MarketLink, NumberPipe, Rating, TextPipe],
  templateUrl: './rating-bars.html',
  styleUrl: './rating-bars.scss',
})
export class RatingBars {
  readonly summary = input.required<ReviewSummary>();
  /** What the links keep: `listingId`, and what a list shows already. */
  readonly params = input<Readonly<Record<string, string | undefined>>>({});
  /** The stars somebody looks at now. Pressing them again shows all. */
  readonly chosen = input<number>();

  protected readonly rows = computed(() => {
    const { rows, total } = this.summary();
    return rows.map(({ stars, count }) => {
      const isChosen = this.chosen() === stars;
      return {
        stars,
        count,
        isChosen,
        percent: total ? (count / total) * 100 : 0,
        params: { ...this.params(), stars: isChosen ? undefined : `${stars}` },
      };
    });
  });
}
