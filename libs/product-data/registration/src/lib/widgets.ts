// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/completeness-of-products': () =>
    import(
      '@marketplace/product-data/today/widget-completeness-of-products'
    ).then((m) => m.CompletenessOfProductsWidget),
  'items/recently-changed-items': () =>
    import(
      '@marketplace/product-data/items/widget-recently-changed-items'
    ).then((m) => m.RecentlyChangedItemsWidget),
  'missing-details/missing-details': () =>
    import(
      '@marketplace/product-data/missing-details/widget-missing-details'
    ).then((m) => m.MissingDetailsWidget),
  'translations/translation-progress': () =>
    import(
      '@marketplace/product-data/translations/widget-translation-progress'
    ).then((m) => m.TranslationProgressWidget),
  'pictures/items-without-pictures': () =>
    import(
      '@marketplace/product-data/pictures/widget-items-without-pictures'
    ).then((m) => m.ItemsWithoutPicturesWidget),
  'approvals/items-to-approve': () =>
    import('@marketplace/product-data/approvals/widget-items-to-approve').then(
      (m) => m.ItemsToApproveWidget,
    ),
  'outlets/outlet-errors': () =>
    import('@marketplace/product-data/outlets/widget-outlet-errors').then(
      (m) => m.OutletErrorsWidget,
    ),
};
