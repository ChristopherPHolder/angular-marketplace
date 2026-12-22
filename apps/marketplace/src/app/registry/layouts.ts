// Written by `npm run libraries` from the plan. Changes are overwritten.
import { LayoutDefinition } from '@marketplace/core/layout/util';

export const layouts: readonly LayoutDefinition[] = [
  {
    kind: 'frame',
    name: 'header-and-footer',
    load: () =>
      import('./layouts/frame/header-and-footer').then(
        (m) => m.HeaderAndFooter,
      ),
  },
  {
    kind: 'frame',
    name: 'side-menu',
    load: () => import('./layouts/frame/side-menu').then((m) => m.SideMenu),
  },
  {
    kind: 'frame',
    name: 'bottom-tabs',
    load: () => import('./layouts/frame/bottom-tabs').then((m) => m.BottomTabs),
  },
  {
    kind: 'frame',
    name: 'split-screen',
    load: () =>
      import('./layouts/frame/split-screen').then((m) => m.SplitScreen),
  },
  {
    kind: 'frame',
    name: 'dashboard',
    load: () => import('./layouts/frame/dashboard').then((m) => m.Dashboard),
  },
  {
    kind: 'frame',
    name: 'distraction-free',
    load: () =>
      import('./layouts/frame/distraction-free').then((m) => m.DistractionFree),
  },
  {
    kind: 'frame',
    name: 'immersive',
    load: () => import('./layouts/frame/immersive').then((m) => m.Immersive),
  },
  {
    kind: 'frame',
    name: 'magazine',
    load: () => import('./layouts/frame/magazine').then((m) => m.Magazine),
  },
  {
    kind: 'frame',
    name: 'embedded',
    load: () => import('./layouts/frame/embedded').then((m) => m.Embedded),
  },
  {
    kind: 'frame',
    name: 'kiosk',
    load: () => import('./layouts/frame/kiosk').then((m) => m.Kiosk),
  },
  {
    kind: 'landing',
    name: 'shop-window',
    load: () =>
      import('./layouts/landing/shop-window').then((m) => m.ShopWindow),
  },
  {
    kind: 'landing',
    name: 'magazine',
    load: () => import('./layouts/landing/magazine').then((m) => m.Magazine),
  },
  {
    kind: 'landing',
    name: 'search-first',
    load: () =>
      import('./layouts/landing/search-first').then((m) => m.SearchFirst),
  },
  {
    kind: 'landing',
    name: 'single-product',
    load: () =>
      import('./layouts/landing/single-product').then((m) => m.SingleProduct),
  },
  {
    kind: 'landing',
    name: 'endless-feed',
    load: () =>
      import('./layouts/landing/endless-feed').then((m) => m.EndlessFeed),
  },
  {
    kind: 'landing',
    name: 'link-hub',
    load: () => import('./layouts/landing/link-hub').then((m) => m.LinkHub),
  },
  {
    kind: 'landing',
    name: 'story',
    load: () => import('./layouts/landing/story').then((m) => m.Story),
  },
  {
    kind: 'results',
    name: 'filters-beside',
    load: () =>
      import('./layouts/results/filters-beside').then((m) => m.FiltersBeside),
  },
  {
    kind: 'results',
    name: 'filters-on-top',
    load: () =>
      import('./layouts/results/filters-on-top').then((m) => m.FiltersOnTop),
  },
  {
    kind: 'results',
    name: 'split-map',
    load: () => import('./layouts/results/split-map').then((m) => m.SplitMap),
  },
  {
    kind: 'results',
    name: 'full-screen-feed',
    load: () =>
      import('./layouts/results/full-screen-feed').then(
        (m) => m.FullScreenFeed,
      ),
  },
  {
    kind: 'results',
    name: 'table',
    load: () => import('./layouts/results/table').then((m) => m.Table),
  },
  {
    kind: 'details',
    name: 'two-columns',
    load: () =>
      import('./layouts/details/two-columns').then((m) => m.TwoColumns),
  },
  {
    kind: 'details',
    name: 'gallery-first',
    load: () =>
      import('./layouts/details/gallery-first').then((m) => m.GalleryFirst),
  },
  {
    kind: 'details',
    name: 'sticky-summary',
    load: () =>
      import('./layouts/details/sticky-summary').then((m) => m.StickySummary),
  },
  {
    kind: 'details',
    name: 'long-story',
    load: () => import('./layouts/details/long-story').then((m) => m.LongStory),
  },
  {
    kind: 'details',
    name: 'tabs',
    load: () => import('./layouts/details/tabs').then((m) => m.Tabs),
  },
  {
    kind: 'details',
    name: 'split-screen',
    load: () =>
      import('./layouts/details/split-screen').then((m) => m.SplitScreen),
  },
  {
    kind: 'details',
    name: 'compact',
    load: () => import('./layouts/details/compact').then((m) => m.Compact),
  },
  {
    kind: 'checkout',
    name: 'one-page',
    load: () => import('./layouts/checkout/one-page').then((m) => m.OnePage),
  },
  {
    kind: 'checkout',
    name: 'steps',
    load: () => import('./layouts/checkout/steps').then((m) => m.Steps),
  },
  {
    kind: 'checkout',
    name: 'accordion',
    load: () => import('./layouts/checkout/accordion').then((m) => m.Accordion),
  },
  {
    kind: 'checkout',
    name: 'side-sheet',
    load: () =>
      import('./layouts/checkout/side-sheet').then((m) => m.SideSheet),
  },
  {
    kind: 'checkout',
    name: 'conversation',
    load: () =>
      import('./layouts/checkout/conversation').then((m) => m.Conversation),
  },
  {
    kind: 'workspace',
    name: 'list-and-detail',
    load: () =>
      import('./layouts/workspace/list-and-detail').then(
        (m) => m.ListAndDetail,
      ),
  },
  {
    kind: 'workspace',
    name: 'dashboard-grid',
    load: () =>
      import('./layouts/workspace/dashboard-grid').then((m) => m.DashboardGrid),
  },
  {
    kind: 'workspace',
    name: 'board',
    load: () => import('./layouts/workspace/board').then((m) => m.Board),
  },
  {
    kind: 'workspace',
    name: 'table',
    load: () => import('./layouts/workspace/table').then((m) => m.Table),
  },
  {
    kind: 'workspace',
    name: 'form-with-preview',
    load: () =>
      import('./layouts/workspace/form-with-preview').then(
        (m) => m.FormWithPreview,
      ),
  },
  {
    kind: 'personal',
    name: 'side-menu',
    load: () => import('./layouts/personal/side-menu').then((m) => m.SideMenu),
  },
  {
    kind: 'personal',
    name: 'tiles',
    load: () => import('./layouts/personal/tiles').then((m) => m.Tiles),
  },
  {
    kind: 'personal',
    name: 'tabs',
    load: () => import('./layouts/personal/tabs').then((m) => m.Tabs),
  },
  {
    kind: 'personal',
    name: 'timeline',
    load: () => import('./layouts/personal/timeline').then((m) => m.Timeline),
  },
  {
    kind: 'arrangement',
    name: 'stack',
    load: () => import('./layouts/arrangement/stack').then((m) => m.Stack),
  },
  {
    kind: 'arrangement',
    name: 'columns',
    load: () => import('./layouts/arrangement/columns').then((m) => m.Columns),
  },
  {
    kind: 'arrangement',
    name: 'sidebar',
    load: () => import('./layouts/arrangement/sidebar').then((m) => m.Sidebar),
  },
  {
    kind: 'arrangement',
    name: 'even-grid',
    load: () =>
      import('./layouts/arrangement/even-grid').then((m) => m.EvenGrid),
  },
  {
    kind: 'arrangement',
    name: 'masonry',
    load: () => import('./layouts/arrangement/masonry').then((m) => m.Masonry),
  },
  {
    kind: 'arrangement',
    name: 'bento',
    load: () => import('./layouts/arrangement/bento').then((m) => m.Bento),
  },
  {
    kind: 'arrangement',
    name: 'free-grid',
    load: () =>
      import('./layouts/arrangement/free-grid').then((m) => m.FreeGrid),
  },
  {
    kind: 'arrangement',
    name: 'swiper',
    load: () => import('./layouts/arrangement/swiper').then((m) => m.Swiper),
  },
  {
    kind: 'arrangement',
    name: 'tabs',
    load: () => import('./layouts/arrangement/tabs').then((m) => m.Tabs),
  },
  {
    kind: 'arrangement',
    name: 'accordion',
    load: () =>
      import('./layouts/arrangement/accordion').then((m) => m.Accordion),
  },
  {
    kind: 'arrangement',
    name: 'steps',
    load: () => import('./layouts/arrangement/steps').then((m) => m.Steps),
  },
  {
    kind: 'arrangement',
    name: 'overlap',
    load: () => import('./layouts/arrangement/overlap').then((m) => m.Overlap),
  },
  {
    kind: 'arrangement',
    name: 'sticky-pair',
    load: () =>
      import('./layouts/arrangement/sticky-pair').then((m) => m.StickyPair),
  },
  {
    kind: 'arrangement',
    name: 'scroll-scenes',
    load: () =>
      import('./layouts/arrangement/scroll-scenes').then((m) => m.ScrollScenes),
  },
  {
    kind: 'arrangement',
    name: 'resizable-panes',
    load: () =>
      import('./layouts/arrangement/resizable-panes').then(
        (m) => m.ResizablePanes,
      ),
  },
  {
    kind: 'arrangement',
    name: 'drawer',
    load: () => import('./layouts/arrangement/drawer').then((m) => m.Drawer),
  },
  {
    kind: 'arrangement',
    name: 'pop-up',
    load: () => import('./layouts/arrangement/pop-up').then((m) => m.PopUp),
  },
  {
    kind: 'arrangement',
    name: 'sticky-bar',
    load: () =>
      import('./layouts/arrangement/sticky-bar').then((m) => m.StickyBar),
  },
];
