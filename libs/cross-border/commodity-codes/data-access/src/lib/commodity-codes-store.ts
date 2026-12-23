import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CategoryLoader } from '@marketplace/entities/category/data-access';
import { Category } from '@marketplace/entities/category/model';
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';

/** Finds what the commodity codes of a page show. */
@Service()
export class CommodityCodesStore {
  private readonly itemsLoader = inject(ItemLoader);
  private readonly categoriesLoader = inject(CategoryLoader);

  items(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    return this.itemsLoader.list(request);
  }

  item(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }

  categories(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Category> | undefined> {
    return this.categoriesLoader.list(request);
  }

  category(id: () => string | undefined): ResourceRef<Category | undefined> {
    return this.categoriesLoader.one(id);
  }
}
