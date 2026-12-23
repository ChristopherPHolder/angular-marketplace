import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';

import { ReviewTitlePipe } from '../review-title-pipe';

/** Everything about one review beside a list, in groups that fold. */
@Component({
  selector: 'entity-review-detail-panel',
  imports: [DatePipe, NumberPipe, ReviewTitlePipe, TextPipe],
  templateUrl: './review-detail-panel.html',
  styleUrl: './review-detail-panel.scss',
})
export class ReviewDetailPanel {
  readonly review = input.required<Review>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.review().id);
    this.copied.set(true);
  }
}
