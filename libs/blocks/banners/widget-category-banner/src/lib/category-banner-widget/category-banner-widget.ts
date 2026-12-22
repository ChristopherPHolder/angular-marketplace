import { Component, computed, inject } from '@angular/core';
import { BannersStore } from '@marketplace/blocks/banners/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  CategoryBannerOptions,
  readCategoryBannerOptions,
} from '../category-banner-options';
import { CategoryBannerSkeleton } from '../category-banner-skeleton/category-banner-skeleton';
import { CategoryBannerWithChips } from '../category-banner-with-chips/category-banner-with-chips';
import { CategoryBannerWithImageMap } from '../category-banner-with-image-map/category-banner-with-image-map';
import { CategoryBannerWithTopSellers } from '../category-banner-with-top-sellers/category-banner-with-top-sellers';

/**
 * The way into one category: its picture, what it is divided in and what
 * people want most.
 */
@Component({
  selector: 'blocks-category-banner-widget',
  imports: [
    CategoryBannerSkeleton,
    CategoryBannerWithChips,
    CategoryBannerWithImageMap,
    CategoryBannerWithTopSellers,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './category-banner-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((chosen.hasValue() && !chosen.value().items.length))`,
  },
})
export class CategoryBannerWidget {
  private readonly widget = injectWidget<CategoryBannerOptions>();
  private readonly store = inject(BannersStore);
  protected readonly design = this.widget.design ?? 'with-chips';
  protected readonly options = readCategoryBannerOptions(this.widget.options);
  protected readonly chosen = this.store.categories(() => ({
    filters: {
      status: 'visible',
      ...(this.options.category
        ? { name: this.options.category }
        : { featured: 'true' }),
    },
    pageSize: 1,
  }));
  private readonly category = computed(() =>
    this.chosen.hasValue() ? this.chosen.value()?.items[0] : undefined,
  );
  private readonly insidePage = this.store.categories(() => {
    const category = this.category();
    return (
      category && {
        filters: { status: 'visible', parentId: category.id },
        pageSize: 8,
      }
    );
  });
  /** What the category is divided in. */
  protected readonly inside = computed(() =>
    this.insidePage.hasValue() ? (this.insidePage.value()?.items ?? []) : [],
  );
  private readonly wantedPage = this.store.listings(() => {
    const category = this.category();
    return category && this.design === 'with-top-sellers'
      ? {
          filters: { status: 'live', categoryId: category.id },
          sort: '-favorites',
          pageSize: 4,
        }
      : undefined;
  });
  /** Nothing yet while they load. */
  protected readonly wanted = computed(() =>
    this.wantedPage.error()
      ? []
      : this.wantedPage.hasValue()
        ? this.wantedPage.value()?.items
        : undefined,
  );
}
