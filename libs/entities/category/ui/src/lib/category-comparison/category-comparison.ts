import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Category } from '@marketplace/entities/category/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CategoryTitlePipe } from '../category-title-pipe';

/** Up to four categories next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-category-comparison',
  imports: [CategoryTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './category-comparison.html',
  styleUrl: './category-comparison.scss',
})
export class CategoryComparison {
  readonly categories = input.required<readonly Category[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.categories()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.categories().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    listings: [...this.compared()].sort(
      (a, b) => (b.listings ?? 0) - (a.listings ?? 0),
    )[0]?.id,
    position: [...this.compared()].sort(
      (a, b) => (b.position ?? 0) - (a.position ?? 0),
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

  protected differs(field: keyof Category): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
