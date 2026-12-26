import { Component, booleanAttribute, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { Link } from '@marketplace/design-system/link';
import { Rating } from '@marketplace/design-system/rating';
import { Review } from '@marketplace/entities/review/model';
import { HelpedButton } from '@marketplace/listing/parts/ui';

/**
 * One review, to read: the stars, what somebody says and photographed, what the
 * seller answered. Others say that it helped them. Content is what else can be
 * done with it.
 */
@Component({
  selector: 'listing-review-card',
  imports: [
    DatePipe,
    HelpedButton,
    Icon,
    Lightbox,
    Link,
    MarketLink,
    MediaImage,
    Rating,
    TextPipe,
  ],
  templateUrl: './review-card.html',
  styleUrl: './review-card.scss',
})
export class ReviewCard {
  readonly review = input.required<Review>();
  /** How many it helped by now, where a page counts along. */
  readonly helpful = input<number>();
  /** Says what it is about, where reviews of different things stand together. */
  readonly withListing = input(false, { transform: booleanAttribute });
  /** Nobody helps themselves. */
  readonly isOwn = input(false, { transform: booleanAttribute });

  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }
}
