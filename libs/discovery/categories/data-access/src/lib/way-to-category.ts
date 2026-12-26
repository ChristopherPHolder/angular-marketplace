import { Signal, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Texts } from '@marketplace/core/localization/util';
import { marketUrl } from '@marketplace/core/navigation/util';
import { Category } from '@marketplace/entities/category/model';

/** A step on the way down. The last one is where somebody is, and leads nowhere. */
export interface CategoryStep {
  readonly label: string;
  readonly link?: string;
}

/** From all categories down to this one, for breadcrumbs. */
export function injectWayTo(
  category: Signal<Category | undefined>,
): Signal<readonly CategoryStep[]> {
  const market = inject(MarketStore);
  const texts = inject(Texts);
  const linkTo = (path: string) =>
    marketUrl(market.configuration().market, `discovery/categories/${path}`);

  return computed(() => {
    const one = category();
    if (!one) return [];
    const { name, parentId, parentName } = one;
    return [
      { label: texts.text('All categories'), link: linkTo('category-index') },
      ...(parentId && parentName
        ? [{ label: parentName, link: linkTo(`category/${parentId}`) }]
        : []),
      { label: name },
    ];
  });
}
