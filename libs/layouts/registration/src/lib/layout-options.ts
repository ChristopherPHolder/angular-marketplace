// Written by `npm run libraries` from the plan. Changes are overwritten.
import { OptionsDeclaration } from '@marketplace/core/layout/util';

/** What a market can choose about each layout, by `<kind>/<name>`. */
export const layoutOptions: Readonly<
  Record<string, () => Promise<OptionsDeclaration>>
> = {
  'frame/header-and-footer': () =>
    import('@marketplace/layouts/frame/header-and-footer').then(
      (m) => m.HEADER_AND_FOOTER_OPTIONS,
    ),
  'frame/side-menu': () =>
    import('@marketplace/layouts/frame/side-menu').then(
      (m) => m.SIDE_MENU_OPTIONS,
    ),
  'frame/bottom-tabs': () =>
    import('@marketplace/layouts/frame/bottom-tabs').then(
      (m) => m.BOTTOM_TABS_OPTIONS,
    ),
  'frame/split-screen': () =>
    import('@marketplace/layouts/frame/split-screen').then(
      (m) => m.SPLIT_SCREEN_OPTIONS,
    ),
  'frame/dashboard': () =>
    import('@marketplace/layouts/frame/dashboard').then(
      (m) => m.DASHBOARD_OPTIONS,
    ),
  'frame/distraction-free': () =>
    import('@marketplace/layouts/frame/distraction-free').then(
      (m) => m.DISTRACTION_FREE_OPTIONS,
    ),
  'frame/immersive': () =>
    import('@marketplace/layouts/frame/immersive').then(
      (m) => m.IMMERSIVE_OPTIONS,
    ),
  'frame/magazine': () =>
    import('@marketplace/layouts/frame/magazine').then(
      (m) => m.MAGAZINE_OPTIONS,
    ),
  'frame/embedded': () =>
    import('@marketplace/layouts/frame/embedded').then(
      (m) => m.EMBEDDED_OPTIONS,
    ),
  'frame/kiosk': () =>
    import('@marketplace/layouts/frame/kiosk').then((m) => m.KIOSK_OPTIONS),
  'landing/shop-window': () =>
    import('@marketplace/layouts/landing/shop-window').then(
      (m) => m.SHOP_WINDOW_OPTIONS,
    ),
  'landing/magazine': () =>
    import('@marketplace/layouts/landing/magazine').then(
      (m) => m.MAGAZINE_OPTIONS,
    ),
  'landing/search-first': () =>
    import('@marketplace/layouts/landing/search-first').then(
      (m) => m.SEARCH_FIRST_OPTIONS,
    ),
  'landing/single-product': () =>
    import('@marketplace/layouts/landing/single-product').then(
      (m) => m.SINGLE_PRODUCT_OPTIONS,
    ),
  'landing/endless-feed': () =>
    import('@marketplace/layouts/landing/endless-feed').then(
      (m) => m.ENDLESS_FEED_OPTIONS,
    ),
  'landing/link-hub': () =>
    import('@marketplace/layouts/landing/link-hub').then(
      (m) => m.LINK_HUB_OPTIONS,
    ),
  'landing/story': () =>
    import('@marketplace/layouts/landing/story').then((m) => m.STORY_OPTIONS),
  'results/filters-beside': () =>
    import('@marketplace/layouts/results/filters-beside').then(
      (m) => m.FILTERS_BESIDE_OPTIONS,
    ),
  'results/filters-on-top': () =>
    import('@marketplace/layouts/results/filters-on-top').then(
      (m) => m.FILTERS_ON_TOP_OPTIONS,
    ),
  'results/split-map': () =>
    import('@marketplace/layouts/results/split-map').then(
      (m) => m.SPLIT_MAP_OPTIONS,
    ),
  'results/full-screen-feed': () =>
    import('@marketplace/layouts/results/full-screen-feed').then(
      (m) => m.FULL_SCREEN_FEED_OPTIONS,
    ),
  'results/table': () =>
    import('@marketplace/layouts/results/table').then((m) => m.TABLE_OPTIONS),
  'details/two-columns': () =>
    import('@marketplace/layouts/details/two-columns').then(
      (m) => m.TWO_COLUMNS_OPTIONS,
    ),
  'details/gallery-first': () =>
    import('@marketplace/layouts/details/gallery-first').then(
      (m) => m.GALLERY_FIRST_OPTIONS,
    ),
  'details/sticky-summary': () =>
    import('@marketplace/layouts/details/sticky-summary').then(
      (m) => m.STICKY_SUMMARY_OPTIONS,
    ),
  'details/long-story': () =>
    import('@marketplace/layouts/details/long-story').then(
      (m) => m.LONG_STORY_OPTIONS,
    ),
  'details/tabs': () =>
    import('@marketplace/layouts/details/tabs').then((m) => m.TABS_OPTIONS),
  'details/split-screen': () =>
    import('@marketplace/layouts/details/split-screen').then(
      (m) => m.SPLIT_SCREEN_OPTIONS,
    ),
  'details/compact': () =>
    import('@marketplace/layouts/details/compact').then(
      (m) => m.COMPACT_OPTIONS,
    ),
  'checkout/one-page': () =>
    import('@marketplace/layouts/checkout/one-page').then(
      (m) => m.ONE_PAGE_OPTIONS,
    ),
  'checkout/steps': () =>
    import('@marketplace/layouts/checkout/steps').then((m) => m.STEPS_OPTIONS),
  'checkout/accordion': () =>
    import('@marketplace/layouts/checkout/accordion').then(
      (m) => m.ACCORDION_OPTIONS,
    ),
  'checkout/side-sheet': () =>
    import('@marketplace/layouts/checkout/side-sheet').then(
      (m) => m.SIDE_SHEET_OPTIONS,
    ),
  'checkout/conversation': () =>
    import('@marketplace/layouts/checkout/conversation').then(
      (m) => m.CONVERSATION_OPTIONS,
    ),
  'workspace/list-and-detail': () =>
    import('@marketplace/layouts/workspace/list-and-detail').then(
      (m) => m.LIST_AND_DETAIL_OPTIONS,
    ),
  'workspace/dashboard-grid': () =>
    import('@marketplace/layouts/workspace/dashboard-grid').then(
      (m) => m.DASHBOARD_GRID_OPTIONS,
    ),
  'workspace/board': () =>
    import('@marketplace/layouts/workspace/board').then((m) => m.BOARD_OPTIONS),
  'workspace/table': () =>
    import('@marketplace/layouts/workspace/table').then((m) => m.TABLE_OPTIONS),
  'workspace/form-with-preview': () =>
    import('@marketplace/layouts/workspace/form-with-preview').then(
      (m) => m.FORM_WITH_PREVIEW_OPTIONS,
    ),
  'personal/side-menu': () =>
    import('@marketplace/layouts/personal/side-menu').then(
      (m) => m.SIDE_MENU_OPTIONS,
    ),
  'personal/tiles': () =>
    import('@marketplace/layouts/personal/tiles').then((m) => m.TILES_OPTIONS),
  'personal/tabs': () =>
    import('@marketplace/layouts/personal/tabs').then((m) => m.TABS_OPTIONS),
  'personal/timeline': () =>
    import('@marketplace/layouts/personal/timeline').then(
      (m) => m.TIMELINE_OPTIONS,
    ),
  'arrangement/stack': () =>
    import('@marketplace/layouts/arrangement/stack').then(
      (m) => m.STACK_OPTIONS,
    ),
  'arrangement/columns': () =>
    import('@marketplace/layouts/arrangement/columns').then(
      (m) => m.COLUMNS_OPTIONS,
    ),
  'arrangement/sidebar': () =>
    import('@marketplace/layouts/arrangement/sidebar').then(
      (m) => m.SIDEBAR_OPTIONS,
    ),
  'arrangement/even-grid': () =>
    import('@marketplace/layouts/arrangement/even-grid').then(
      (m) => m.EVEN_GRID_OPTIONS,
    ),
  'arrangement/masonry': () =>
    import('@marketplace/layouts/arrangement/masonry').then(
      (m) => m.MASONRY_OPTIONS,
    ),
  'arrangement/bento': () =>
    import('@marketplace/layouts/arrangement/bento').then(
      (m) => m.BENTO_OPTIONS,
    ),
  'arrangement/free-grid': () =>
    import('@marketplace/layouts/arrangement/free-grid').then(
      (m) => m.FREE_GRID_OPTIONS,
    ),
  'arrangement/swiper': () =>
    import('@marketplace/layouts/arrangement/swiper').then(
      (m) => m.SWIPER_OPTIONS,
    ),
  'arrangement/tabs': () =>
    import('@marketplace/layouts/arrangement/tabs').then((m) => m.TABS_OPTIONS),
  'arrangement/accordion': () =>
    import('@marketplace/layouts/arrangement/accordion').then(
      (m) => m.ACCORDION_OPTIONS,
    ),
  'arrangement/steps': () =>
    import('@marketplace/layouts/arrangement/steps').then(
      (m) => m.STEPS_OPTIONS,
    ),
  'arrangement/overlap': () =>
    import('@marketplace/layouts/arrangement/overlap').then(
      (m) => m.OVERLAP_OPTIONS,
    ),
  'arrangement/sticky-pair': () =>
    import('@marketplace/layouts/arrangement/sticky-pair').then(
      (m) => m.STICKY_PAIR_OPTIONS,
    ),
  'arrangement/scroll-scenes': () =>
    import('@marketplace/layouts/arrangement/scroll-scenes').then(
      (m) => m.SCROLL_SCENES_OPTIONS,
    ),
  'arrangement/resizable-panes': () =>
    import('@marketplace/layouts/arrangement/resizable-panes').then(
      (m) => m.RESIZABLE_PANES_OPTIONS,
    ),
  'arrangement/drawer': () =>
    import('@marketplace/layouts/arrangement/drawer').then(
      (m) => m.DRAWER_OPTIONS,
    ),
  'arrangement/card-wall': () =>
    import('@marketplace/layouts/arrangement/card-wall').then(
      (m) => m.CARD_WALL_OPTIONS,
    ),
  'arrangement/pop-up': () =>
    import('@marketplace/layouts/arrangement/pop-up').then(
      (m) => m.POP_UP_OPTIONS,
    ),
  'arrangement/sticky-bar': () =>
    import('@marketplace/layouts/arrangement/sticky-bar').then(
      (m) => m.STICKY_BAR_OPTIONS,
    ),
};
