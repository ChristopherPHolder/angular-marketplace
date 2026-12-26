// Written by `npm run libraries` from the plan. Changes are overwritten.
import { LayoutDefinition } from '@marketplace/core/layout/util';

export const layouts: readonly LayoutDefinition[] = [
  {
    kind: 'frame',
    name: 'header-and-footer',
    load: () =>
      import('./frame/header-and-footer').then((m) => m.HeaderAndFooter),
  },
  {
    kind: 'frame',
    name: 'side-menu',
    load: () => import('./frame/side-menu').then((m) => m.SideMenu),
  },
  {
    kind: 'frame',
    name: 'bottom-tabs',
    load: () => import('./frame/bottom-tabs').then((m) => m.BottomTabs),
  },
  {
    kind: 'frame',
    name: 'split-screen',
    load: () => import('./frame/split-screen').then((m) => m.SplitScreen),
  },
  {
    kind: 'frame',
    name: 'dashboard',
    load: () => import('./frame/dashboard').then((m) => m.Dashboard),
  },
  {
    kind: 'frame',
    name: 'distraction-free',
    load: () =>
      import('./frame/distraction-free').then((m) => m.DistractionFree),
  },
  {
    kind: 'frame',
    name: 'immersive',
    load: () => import('./frame/immersive').then((m) => m.Immersive),
  },
  {
    kind: 'frame',
    name: 'magazine',
    load: () => import('./frame/magazine').then((m) => m.Magazine),
  },
  {
    kind: 'frame',
    name: 'embedded',
    load: () => import('./frame/embedded').then((m) => m.Embedded),
  },
  {
    kind: 'frame',
    name: 'kiosk',
    load: () => import('./frame/kiosk').then((m) => m.Kiosk),
  },
  {
    kind: 'landing',
    name: 'shop-window',
    load: () => import('./landing/shop-window').then((m) => m.ShopWindow),
  },
  {
    kind: 'landing',
    name: 'magazine',
    load: () => import('./landing/magazine').then((m) => m.Magazine),
  },
  {
    kind: 'landing',
    name: 'search-first',
    load: () => import('./landing/search-first').then((m) => m.SearchFirst),
  },
  {
    kind: 'landing',
    name: 'single-product',
    load: () => import('./landing/single-product').then((m) => m.SingleProduct),
  },
  {
    kind: 'landing',
    name: 'endless-feed',
    load: () => import('./landing/endless-feed').then((m) => m.EndlessFeed),
  },
  {
    kind: 'landing',
    name: 'link-hub',
    load: () => import('./landing/link-hub').then((m) => m.LinkHub),
  },
  {
    kind: 'landing',
    name: 'story',
    load: () => import('./landing/story').then((m) => m.Story),
  },
  {
    kind: 'results',
    name: 'filters-beside',
    load: () => import('./results/filters-beside').then((m) => m.FiltersBeside),
  },
  {
    kind: 'results',
    name: 'filters-on-top',
    load: () => import('./results/filters-on-top').then((m) => m.FiltersOnTop),
  },
  {
    kind: 'results',
    name: 'split-map',
    load: () => import('./results/split-map').then((m) => m.SplitMap),
  },
  {
    kind: 'results',
    name: 'full-screen-feed',
    load: () =>
      import('./results/full-screen-feed').then((m) => m.FullScreenFeed),
  },
  {
    kind: 'results',
    name: 'table',
    load: () => import('./results/table').then((m) => m.Table),
  },
  {
    kind: 'details',
    name: 'two-columns',
    load: () => import('./details/two-columns').then((m) => m.TwoColumns),
  },
  {
    kind: 'details',
    name: 'gallery-first',
    load: () => import('./details/gallery-first').then((m) => m.GalleryFirst),
  },
  {
    kind: 'details',
    name: 'sticky-summary',
    load: () => import('./details/sticky-summary').then((m) => m.StickySummary),
  },
  {
    kind: 'details',
    name: 'long-story',
    load: () => import('./details/long-story').then((m) => m.LongStory),
  },
  {
    kind: 'details',
    name: 'tabs',
    load: () => import('./details/tabs').then((m) => m.Tabs),
  },
  {
    kind: 'details',
    name: 'split-screen',
    load: () => import('./details/split-screen').then((m) => m.SplitScreen),
  },
  {
    kind: 'details',
    name: 'compact',
    load: () => import('./details/compact').then((m) => m.Compact),
  },
  {
    kind: 'checkout',
    name: 'one-page',
    load: () => import('./checkout/one-page').then((m) => m.OnePage),
  },
  {
    kind: 'checkout',
    name: 'steps',
    load: () => import('./checkout/steps').then((m) => m.Steps),
  },
  {
    kind: 'checkout',
    name: 'accordion',
    load: () => import('./checkout/accordion').then((m) => m.Accordion),
  },
  {
    kind: 'checkout',
    name: 'side-sheet',
    load: () => import('./checkout/side-sheet').then((m) => m.SideSheet),
  },
  {
    kind: 'checkout',
    name: 'conversation',
    load: () => import('./checkout/conversation').then((m) => m.Conversation),
  },
  {
    kind: 'workspace',
    name: 'list-and-detail',
    load: () =>
      import('./workspace/list-and-detail').then((m) => m.ListAndDetail),
  },
  {
    kind: 'workspace',
    name: 'dashboard-grid',
    load: () =>
      import('./workspace/dashboard-grid').then((m) => m.DashboardGrid),
  },
  {
    kind: 'workspace',
    name: 'board',
    load: () => import('./workspace/board').then((m) => m.Board),
  },
  {
    kind: 'workspace',
    name: 'table',
    load: () => import('./workspace/table').then((m) => m.Table),
  },
  {
    kind: 'workspace',
    name: 'form-with-preview',
    load: () =>
      import('./workspace/form-with-preview').then((m) => m.FormWithPreview),
  },
  {
    kind: 'personal',
    name: 'side-menu',
    load: () => import('./personal/side-menu').then((m) => m.SideMenu),
  },
  {
    kind: 'personal',
    name: 'tiles',
    load: () => import('./personal/tiles').then((m) => m.Tiles),
  },
  {
    kind: 'personal',
    name: 'tabs',
    load: () => import('./personal/tabs').then((m) => m.Tabs),
  },
  {
    kind: 'personal',
    name: 'timeline',
    load: () => import('./personal/timeline').then((m) => m.Timeline),
  },
  {
    kind: 'arrangement',
    name: 'stack',
    load: () => import('./arrangement/stack').then((m) => m.Stack),
  },
  {
    kind: 'arrangement',
    name: 'columns',
    load: () => import('./arrangement/columns').then((m) => m.Columns),
  },
  {
    kind: 'arrangement',
    name: 'sidebar',
    load: () => import('./arrangement/sidebar').then((m) => m.Sidebar),
  },
  {
    kind: 'arrangement',
    name: 'even-grid',
    load: () => import('./arrangement/even-grid').then((m) => m.EvenGrid),
  },
  {
    kind: 'arrangement',
    name: 'masonry',
    load: () => import('./arrangement/masonry').then((m) => m.Masonry),
  },
  {
    kind: 'arrangement',
    name: 'bento',
    load: () => import('./arrangement/bento').then((m) => m.Bento),
  },
  {
    kind: 'arrangement',
    name: 'free-grid',
    load: () => import('./arrangement/free-grid').then((m) => m.FreeGrid),
  },
  {
    kind: 'arrangement',
    name: 'swiper',
    load: () => import('./arrangement/swiper').then((m) => m.Swiper),
  },
  {
    kind: 'arrangement',
    name: 'tabs',
    load: () => import('./arrangement/tabs').then((m) => m.Tabs),
  },
  {
    kind: 'arrangement',
    name: 'accordion',
    load: () => import('./arrangement/accordion').then((m) => m.Accordion),
  },
  {
    kind: 'arrangement',
    name: 'steps',
    load: () => import('./arrangement/steps').then((m) => m.Steps),
  },
  {
    kind: 'arrangement',
    name: 'overlap',
    load: () => import('./arrangement/overlap').then((m) => m.Overlap),
  },
  {
    kind: 'arrangement',
    name: 'sticky-pair',
    load: () => import('./arrangement/sticky-pair').then((m) => m.StickyPair),
  },
  {
    kind: 'arrangement',
    name: 'scroll-scenes',
    load: () =>
      import('./arrangement/scroll-scenes').then((m) => m.ScrollScenes),
  },
  {
    kind: 'arrangement',
    name: 'resizable-panes',
    load: () =>
      import('./arrangement/resizable-panes').then((m) => m.ResizablePanes),
  },
  {
    kind: 'arrangement',
    name: 'drawer',
    load: () => import('./arrangement/drawer').then((m) => m.Drawer),
  },
  {
    kind: 'arrangement',
    name: 'card-wall',
    load: () => import('./arrangement/card-wall').then((m) => m.CardWall),
  },
  {
    kind: 'arrangement',
    name: 'pop-up',
    load: () => import('./arrangement/pop-up').then((m) => m.PopUp),
  },
  {
    kind: 'arrangement',
    name: 'sticky-bar',
    load: () => import('./arrangement/sticky-bar').then((m) => m.StickyBar),
  },
];
