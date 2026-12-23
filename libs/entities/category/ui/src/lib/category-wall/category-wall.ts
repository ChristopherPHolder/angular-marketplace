import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Category } from '@marketplace/entities/category/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CategoryTitlePipe } from '../category-title-pipe';

/** The categories by their picture, large enough to recognise. */
@Component({
  selector: 'entity-category-wall',
  imports: [CategoryTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './category-wall.html',
  styleUrl: './category-wall.scss',
})
export class CategoryWall {
  readonly categories = input.required<readonly Category[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.categories().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.categories().length - this.pictured().length,
  );
}
