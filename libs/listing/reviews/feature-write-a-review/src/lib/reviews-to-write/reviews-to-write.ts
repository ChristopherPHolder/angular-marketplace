import { Component, Resource, computed, inject } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { toWriteAbout } from '@marketplace/listing/reviews/util';

/** What arrived and waits for a word, and what somebody said before. */
@Component({
  selector: 'listing-reviews-to-write',
  imports: [
    Badge,
    DatePipe,
    EmptyState,
    Icon,
    LoadingState,
    MarketLink,
    MediaImage,
    Rating,
    TextPipe,
  ],
  templateUrl: './reviews-to-write.html',
  styleUrl: './reviews-to-write.scss',
})
export class ReviewsToWrite {
  private readonly store = inject(ReviewsStore);
  private readonly orders = this.store.arrived();
  private readonly mine = this.store.mine();

  protected readonly written = computed(() =>
    this.mine.hasValue() ? this.mine.value().items : [],
  );
  private readonly bought = computed(() =>
    this.orders.hasValue() ? this.orders.value().items : [],
  );
  /** Unknown until both are here, or something would be asked for twice. */
  protected readonly open = computed(() => {
    const both: readonly Resource<unknown>[] = [this.mine, this.orders];
    return both.every((one) => one.hasValue() || one.error())
      ? toWriteAbout(this.bought(), this.written())
      : undefined;
  });
}
