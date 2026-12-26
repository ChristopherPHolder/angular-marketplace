import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { backdropOf } from '@marketplace/core/media/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  injectSearch,
  provideSearch,
} from '@marketplace/core/search/data-access';
import { SearchFilters } from '@marketplace/core/search/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Breadcrumb } from '@marketplace/design-system/breadcrumb';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CategoriesStore,
  injectWayTo,
} from '@marketplace/discovery/categories/data-access';
import {
  Category,
  childCategories,
} from '@marketplace/entities/category/model';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingResults } from '@marketplace/entities/listing/ui';

/** Everything in a category and below it, with narrower ones to go on to. */
@Component({
  selector: 'discovery-category-page',
  imports: [
    Breadcrumb,
    ListingResults,
    LoadFailure,
    LoadingState,
    MarketLink,
    MediaImage,
    NumberPipe,
    PageLayout,
    SearchFilters,
    Slot,
    TextPipe,
  ],
  providers: [
    provideSearch(() => {
      const id = injectRouteId();
      return { always: () => ({ categoryId: [id()] }) };
    }),
  ],
  templateUrl: './category-page.html',
  styleUrl: './category-page.scss',
})
export class CategoryPage {
  private readonly store = inject(CategoriesStore);
  protected readonly search = injectSearch<Listing>();

  protected readonly id = injectRouteId();
  protected readonly context = computed(() => ({ categoryId: this.id() }));
  protected readonly one = this.store.one(this.id);
  protected readonly category = computed(() =>
    this.one.hasValue() ? this.one.value() : undefined,
  );
  protected readonly wayHere = injectWayTo(this.category);
  protected readonly backdrop = computed(() => {
    const picture = this.category()?.picture;
    return picture && backdropOf(picture);
  });

  protected readonly all = this.store.list(() => ({
    sort: 'position',
    pageSize: 100,
  }));
  /** What is in it. Where there is nothing narrower, those beside it. */
  protected readonly near = computed(() => {
    const inside = this.filledBelow(this.id());
    return inside.length ? inside : this.filledBelow(this.category()?.parentId);
  });

  constructor() {
    describePage(() => {
      const category = this.category();
      return {
        title: category?.name ?? 'Category',
        description: category?.description,
        image: category?.picture?.src,
      };
    });
  }

  /** Nobody has to open an empty one to find that out. */
  private filledBelow(id: string | undefined): readonly Category[] {
    const all = this.all.hasValue() ? this.all.value().items : [];
    return childCategories(all, id).filter(
      (one) => one.listings > 0 || one.id === this.id(),
    );
  }
}
