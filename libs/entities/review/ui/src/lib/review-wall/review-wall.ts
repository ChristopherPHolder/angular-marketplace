import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReviewTitlePipe } from '../review-title-pipe';

/** The reviews by their pictures, large enough to recognise. */
@Component({
  selector: 'entity-review-wall',
  imports: [MarketLink, NumberPipe, ReviewTitlePipe, TextPipe],
  templateUrl: './review-wall.html',
  styleUrl: './review-wall.scss',
})
export class ReviewWall {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.reviews().filter((one) => one.pictures?.[0]),
  );
  protected readonly without = computed(
    () => this.reviews().length - this.pictured().length,
  );
}
