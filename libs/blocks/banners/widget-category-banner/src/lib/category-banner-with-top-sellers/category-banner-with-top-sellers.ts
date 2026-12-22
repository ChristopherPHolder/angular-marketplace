import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';

/**
 * The category on one side, and a chart of what people save most on the other.
 */
@Component({
  selector: 'blocks-category-banner-with-top-sellers',
  imports: [
    CategoryTitlePipe,
    Icon,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    Skeleton,
    TextPipe,
  ],
  templateUrl: './category-banner-with-top-sellers.html',
  styleUrl: './category-banner-with-top-sellers.scss',
})
export class CategoryBannerWithTopSellers {
  readonly chosen = input.required<readonly Category[]>();
  readonly wanted = input.required<readonly Listing[] | undefined>();
}
