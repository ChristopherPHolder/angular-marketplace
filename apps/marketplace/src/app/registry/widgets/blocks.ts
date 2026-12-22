// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'banners/announcement-strip': () =>
    import('@marketplace/blocks/banners/widget-announcement-strip').then(
      (m) => m.AnnouncementStripWidget,
    ),
  'banners/image-banner': () =>
    import('@marketplace/blocks/banners/widget-image-banner').then(
      (m) => m.ImageBannerWidget,
    ),
  'banners/promo-tile': () =>
    import('@marketplace/blocks/banners/widget-promo-tile').then(
      (m) => m.PromoTileWidget,
    ),
  'banners/sticky-banner': () =>
    import('@marketplace/blocks/banners/widget-sticky-banner').then(
      (m) => m.StickyBannerWidget,
    ),
  'banners/category-banner': () =>
    import('@marketplace/blocks/banners/widget-category-banner').then(
      (m) => m.CategoryBannerWidget,
    ),
  'banners/app-download': () =>
    import('@marketplace/blocks/banners/widget-app-download').then(
      (m) => m.AppDownloadWidget,
    ),
  'banners/sign-in-nudge': () =>
    import('@marketplace/blocks/banners/widget-sign-in-nudge').then(
      (m) => m.SignInNudgeWidget,
    ),
  'heroes/search-hero': () =>
    import('@marketplace/blocks/heroes/widget-search-hero').then(
      (m) => m.SearchHeroWidget,
    ),
  'heroes/video-hero': () =>
    import('@marketplace/blocks/heroes/widget-video-hero').then(
      (m) => m.VideoHeroWidget,
    ),
  'heroes/slider-hero': () =>
    import('@marketplace/blocks/heroes/widget-slider-hero').then(
      (m) => m.SliderHeroWidget,
    ),
  'heroes/product-hero': () =>
    import('@marketplace/blocks/heroes/widget-product-hero').then(
      (m) => m.ProductHeroWidget,
    ),
  'heroes/editorial-hero': () =>
    import('@marketplace/blocks/heroes/widget-editorial-hero').then(
      (m) => m.EditorialHeroWidget,
    ),
  'heroes/event-hero': () =>
    import('@marketplace/blocks/heroes/widget-event-hero').then(
      (m) => m.EventHeroWidget,
    ),
};
