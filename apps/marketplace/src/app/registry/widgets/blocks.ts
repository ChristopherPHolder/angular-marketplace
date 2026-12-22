// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'banners/image-banner': () =>
    import('@marketplace/blocks/banners/widget-image-banner').then(
      (m) => m.ImageBannerWidget,
    ),
  'banners/promo-tile': () =>
    import('@marketplace/blocks/banners/widget-promo-tile').then(
      (m) => m.PromoTileWidget,
    ),
  'banners/app-download': () =>
    import('@marketplace/blocks/banners/widget-app-download').then(
      (m) => m.AppDownloadWidget,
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
  'listings/listing-carousel': () =>
    import('@marketplace/blocks/listings/widget-listing-carousel').then(
      (m) => m.ListingCarouselWidget,
    ),
  'listings/listing-grid': () =>
    import('@marketplace/blocks/listings/widget-listing-grid').then(
      (m) => m.ListingGridWidget,
    ),
  'showcases/brand-wall': () =>
    import('@marketplace/blocks/showcases/widget-brand-wall').then(
      (m) => m.BrandWallWidget,
    ),
  'showcases/lookbook': () =>
    import('@marketplace/blocks/showcases/widget-lookbook').then(
      (m) => m.LookbookWidget,
    ),
  'showcases/seller-grid': () =>
    import('@marketplace/blocks/showcases/widget-seller-grid').then(
      (m) => m.SellerGridWidget,
    ),
  'showcases/video-reel': () =>
    import('@marketplace/blocks/showcases/widget-video-reel').then(
      (m) => m.VideoReelWidget,
    ),
  'text/rich-text': () =>
    import('@marketplace/blocks/text/widget-rich-text').then(
      (m) => m.RichTextWidget,
    ),
  'text/quote': () =>
    import('@marketplace/blocks/text/widget-quote').then((m) => m.QuoteWidget),
  'text/questions-and-answers-block': () =>
    import('@marketplace/blocks/text/widget-questions-and-answers-block').then(
      (m) => m.QuestionsAndAnswersBlockWidget,
    ),
  'text/steps': () =>
    import('@marketplace/blocks/text/widget-steps').then((m) => m.StepsWidget),
  'text/text-table': () =>
    import('@marketplace/blocks/text/widget-text-table').then(
      (m) => m.TextTableWidget,
    ),
  'text/contents-list': () =>
    import('@marketplace/blocks/text/widget-contents-list').then(
      (m) => m.ContentsListWidget,
    ),
};
