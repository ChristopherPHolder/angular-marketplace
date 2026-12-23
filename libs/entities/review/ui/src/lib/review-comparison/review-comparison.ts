import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReviewTitlePipe } from '../review-title-pipe';

/** Up to four reviews next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-review-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, ReviewTitlePipe, TextPipe],
  templateUrl: './review-comparison.html',
  styleUrl: './review-comparison.scss',
})
export class ReviewComparison {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.reviews()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.reviews().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    helpful: [...this.compared()].sort(
      (a, b) => (b.helpful ?? 0) - (a.helpful ?? 0),
    )[0]?.id,
    rating: [...this.compared()].sort(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Review): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
