// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetSettings } from '@marketplace/core/widgets/util';

/** What can be chosen about each widget. */
export const widgetSettings: Readonly<
  Record<string, () => Promise<WidgetSettings>>
> = {
  'discovery/categories/breadcrumbs': () =>
    import('@marketplace/discovery/categories/widget-breadcrumbs').then(
      (m) => m.breadcrumbsSettings,
    ),
  'search/query/suggestions': () =>
    import('@marketplace/search/query/widget-suggestions').then(
      (m) => m.suggestionsSettings,
    ),
  'listing/details/gallery': () =>
    import('@marketplace/listing/details/widget-gallery').then(
      (m) => m.gallerySettings,
    ),
  'listing/details/description': () =>
    import('@marketplace/listing/details/widget-description').then(
      (m) => m.descriptionSettings,
    ),
  'listing/details/specifications': () =>
    import('@marketplace/listing/details/widget-specifications').then(
      (m) => m.specificationsSettings,
    ),
  'listing/details/documents': () =>
    import('@marketplace/listing/details/widget-documents').then(
      (m) => m.documentsSettings,
    ),
  'listing/media/360-view': () =>
    import('@marketplace/listing/media/widget-360-view').then(
      (m) => m.view360Settings,
    ),
  'listing/location/map': () =>
    import('@marketplace/listing/location/widget-map').then(
      (m) => m.mapSettings,
    ),
  'listing/location/distance': () =>
    import('@marketplace/listing/location/widget-distance').then(
      (m) => m.distanceSettings,
    ),
  'purchase/auctions/countdown': () =>
    import('@marketplace/purchase/auctions/widget-countdown').then(
      (m) => m.countdownSettings,
    ),
  'purchase/payments/deposit': () =>
    import('@marketplace/purchase/payments/widget-deposit').then(
      (m) => m.depositSettings,
    ),
  'services/overview/open-service-offers': () =>
    import('@marketplace/services/overview/widget-open-service-offers').then(
      (m) => m.openServiceOffersSettings,
    ),
  'services/finance/monthly-cost': () =>
    import('@marketplace/services/finance/widget-monthly-cost').then(
      (m) => m.monthlyCostSettings,
    ),
  'services/finance/affordable-price': () =>
    import('@marketplace/services/finance/widget-affordable-price').then(
      (m) => m.affordablePriceSettings,
    ),
  'blocks/showcases/lookbook': () =>
    import('@marketplace/blocks/showcases/widget-lookbook').then(
      (m) => m.lookbookSettings,
    ),
  'blocks/text/quote': () =>
    import('@marketplace/blocks/text/widget-quote').then(
      (m) => m.quoteSettings,
    ),
  'blocks/text/steps': () =>
    import('@marketplace/blocks/text/widget-steps').then(
      (m) => m.stepsSettings,
    ),
  'studio/themes/theme-preview': () =>
    import('@marketplace/studio/themes/widget-theme-preview').then(
      (m) => m.themePreviewSettings,
    ),
  'studio/layouts/layout-preview': () =>
    import('@marketplace/studio/layouts/widget-layout-preview').then(
      (m) => m.layoutPreviewSettings,
    ),
  'studio/widget-library/widget-picker': () =>
    import('@marketplace/studio/widget-library/widget-widget-picker').then(
      (m) => m.widgetPickerSettings,
    ),
  'studio/modules/module-status': () =>
    import('@marketplace/studio/modules/widget-module-status').then(
      (m) => m.moduleStatusSettings,
    ),
};
