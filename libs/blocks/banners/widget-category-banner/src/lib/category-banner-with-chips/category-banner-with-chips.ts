import { Component, input } from '@angular/core';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';

/** The name across the picture, and everything inside as chips below it. */
@Component({
  selector: 'blocks-category-banner-with-chips',
  imports: [CategoryTitlePipe, MarketLink, MediaImage],
  templateUrl: './category-banner-with-chips.html',
  styleUrl: './category-banner-with-chips.scss',
})
export class CategoryBannerWithChips {
  readonly chosen = input.required<readonly Category[]>();
  readonly inside = input.required<readonly Category[]>();
}
