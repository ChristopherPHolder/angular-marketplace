// Written by `npm run libraries` from the plan. Changes are overwritten.
import { LayoutDefinition } from '@marketplace/core/layout/util';

export const layouts: readonly LayoutDefinition[] = [
  {
    kind: 'frame',
    name: 'header-and-footer',
    load: {
      phone: () =>
        import('./layouts/frame/header-and-footer.phone').then(
          (m) => m.HeaderAndFooterPhone,
        ),
      desktop: () =>
        import('./layouts/frame/header-and-footer.desktop').then(
          (m) => m.HeaderAndFooterDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'side-menu',
    load: {
      phone: () =>
        import('./layouts/frame/side-menu.phone').then((m) => m.SideMenuPhone),
      desktop: () =>
        import('./layouts/frame/side-menu.desktop').then(
          (m) => m.SideMenuDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'bottom-tabs',
    load: {
      phone: () =>
        import('./layouts/frame/bottom-tabs.phone').then(
          (m) => m.BottomTabsPhone,
        ),
      desktop: () =>
        import('./layouts/frame/bottom-tabs.desktop').then(
          (m) => m.BottomTabsDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'split-screen',
    load: {
      phone: () =>
        import('./layouts/frame/split-screen.phone').then(
          (m) => m.SplitScreenPhone,
        ),
      desktop: () =>
        import('./layouts/frame/split-screen.desktop').then(
          (m) => m.SplitScreenDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'dashboard',
    load: {
      phone: () =>
        import('./layouts/frame/dashboard.phone').then((m) => m.DashboardPhone),
      desktop: () =>
        import('./layouts/frame/dashboard.desktop').then(
          (m) => m.DashboardDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'distraction-free',
    load: {
      phone: () =>
        import('./layouts/frame/distraction-free.phone').then(
          (m) => m.DistractionFreePhone,
        ),
      desktop: () =>
        import('./layouts/frame/distraction-free.desktop').then(
          (m) => m.DistractionFreeDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'immersive',
    load: {
      phone: () =>
        import('./layouts/frame/immersive.phone').then((m) => m.ImmersivePhone),
      desktop: () =>
        import('./layouts/frame/immersive.desktop').then(
          (m) => m.ImmersiveDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'magazine',
    load: {
      phone: () =>
        import('./layouts/frame/magazine.phone').then((m) => m.MagazinePhone),
      desktop: () =>
        import('./layouts/frame/magazine.desktop').then(
          (m) => m.MagazineDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'embedded',
    load: {
      phone: () =>
        import('./layouts/frame/embedded.phone').then((m) => m.EmbeddedPhone),
      desktop: () =>
        import('./layouts/frame/embedded.desktop').then(
          (m) => m.EmbeddedDesktop,
        ),
    },
  },
  {
    kind: 'frame',
    name: 'kiosk',
    load: {
      phone: () =>
        import('./layouts/frame/kiosk.phone').then((m) => m.KioskPhone),
      desktop: () =>
        import('./layouts/frame/kiosk.desktop').then((m) => m.KioskDesktop),
    },
  },
  {
    kind: 'landing',
    name: 'shop-window',
    load: {
      phone: () =>
        import('./layouts/landing/shop-window.phone').then(
          (m) => m.ShopWindowPhone,
        ),
      desktop: () =>
        import('./layouts/landing/shop-window.desktop').then(
          (m) => m.ShopWindowDesktop,
        ),
    },
  },
  {
    kind: 'landing',
    name: 'magazine',
    load: {
      phone: () =>
        import('./layouts/landing/magazine.phone').then((m) => m.MagazinePhone),
      desktop: () =>
        import('./layouts/landing/magazine.desktop').then(
          (m) => m.MagazineDesktop,
        ),
    },
  },
  {
    kind: 'landing',
    name: 'search-first',
    load: {
      phone: () =>
        import('./layouts/landing/search-first.phone').then(
          (m) => m.SearchFirstPhone,
        ),
      desktop: () =>
        import('./layouts/landing/search-first.desktop').then(
          (m) => m.SearchFirstDesktop,
        ),
    },
  },
  {
    kind: 'landing',
    name: 'single-product',
    load: {
      phone: () =>
        import('./layouts/landing/single-product.phone').then(
          (m) => m.SingleProductPhone,
        ),
      desktop: () =>
        import('./layouts/landing/single-product.desktop').then(
          (m) => m.SingleProductDesktop,
        ),
    },
  },
  {
    kind: 'landing',
    name: 'endless-feed',
    load: {
      phone: () =>
        import('./layouts/landing/endless-feed.phone').then(
          (m) => m.EndlessFeedPhone,
        ),
      desktop: () =>
        import('./layouts/landing/endless-feed.desktop').then(
          (m) => m.EndlessFeedDesktop,
        ),
    },
  },
  {
    kind: 'landing',
    name: 'link-hub',
    load: {
      phone: () =>
        import('./layouts/landing/link-hub.phone').then((m) => m.LinkHubPhone),
      desktop: () =>
        import('./layouts/landing/link-hub.desktop').then(
          (m) => m.LinkHubDesktop,
        ),
    },
  },
  {
    kind: 'results',
    name: 'filters-beside',
    load: {
      phone: () =>
        import('./layouts/results/filters-beside.phone').then(
          (m) => m.FiltersBesidePhone,
        ),
      desktop: () =>
        import('./layouts/results/filters-beside.desktop').then(
          (m) => m.FiltersBesideDesktop,
        ),
    },
  },
  {
    kind: 'results',
    name: 'filters-on-top',
    load: {
      phone: () =>
        import('./layouts/results/filters-on-top.phone').then(
          (m) => m.FiltersOnTopPhone,
        ),
      desktop: () =>
        import('./layouts/results/filters-on-top.desktop').then(
          (m) => m.FiltersOnTopDesktop,
        ),
    },
  },
  {
    kind: 'results',
    name: 'split-map',
    load: {
      phone: () =>
        import('./layouts/results/split-map.phone').then(
          (m) => m.SplitMapPhone,
        ),
      desktop: () =>
        import('./layouts/results/split-map.desktop').then(
          (m) => m.SplitMapDesktop,
        ),
    },
  },
  {
    kind: 'results',
    name: 'full-screen-feed',
    load: {
      phone: () =>
        import('./layouts/results/full-screen-feed.phone').then(
          (m) => m.FullScreenFeedPhone,
        ),
      desktop: () =>
        import('./layouts/results/full-screen-feed.desktop').then(
          (m) => m.FullScreenFeedDesktop,
        ),
    },
  },
  {
    kind: 'results',
    name: 'table',
    load: {
      phone: () =>
        import('./layouts/results/table.phone').then((m) => m.TablePhone),
      desktop: () =>
        import('./layouts/results/table.desktop').then((m) => m.TableDesktop),
    },
  },
  {
    kind: 'details',
    name: 'two-columns',
    load: {
      phone: () =>
        import('./layouts/details/two-columns.phone').then(
          (m) => m.TwoColumnsPhone,
        ),
      desktop: () =>
        import('./layouts/details/two-columns.desktop').then(
          (m) => m.TwoColumnsDesktop,
        ),
    },
  },
  {
    kind: 'details',
    name: 'gallery-first',
    load: {
      phone: () =>
        import('./layouts/details/gallery-first.phone').then(
          (m) => m.GalleryFirstPhone,
        ),
      desktop: () =>
        import('./layouts/details/gallery-first.desktop').then(
          (m) => m.GalleryFirstDesktop,
        ),
    },
  },
  {
    kind: 'details',
    name: 'sticky-summary',
    load: {
      phone: () =>
        import('./layouts/details/sticky-summary.phone').then(
          (m) => m.StickySummaryPhone,
        ),
      desktop: () =>
        import('./layouts/details/sticky-summary.desktop').then(
          (m) => m.StickySummaryDesktop,
        ),
    },
  },
  {
    kind: 'details',
    name: 'long-story',
    load: {
      phone: () =>
        import('./layouts/details/long-story.phone').then(
          (m) => m.LongStoryPhone,
        ),
      desktop: () =>
        import('./layouts/details/long-story.desktop').then(
          (m) => m.LongStoryDesktop,
        ),
    },
  },
  {
    kind: 'details',
    name: 'tabs',
    load: {
      phone: () =>
        import('./layouts/details/tabs.phone').then((m) => m.TabsPhone),
      desktop: () =>
        import('./layouts/details/tabs.desktop').then((m) => m.TabsDesktop),
    },
  },
  {
    kind: 'details',
    name: 'split-screen',
    load: {
      phone: () =>
        import('./layouts/details/split-screen.phone').then(
          (m) => m.SplitScreenPhone,
        ),
      desktop: () =>
        import('./layouts/details/split-screen.desktop').then(
          (m) => m.SplitScreenDesktop,
        ),
    },
  },
  {
    kind: 'details',
    name: 'compact',
    load: {
      phone: () =>
        import('./layouts/details/compact.phone').then((m) => m.CompactPhone),
      desktop: () =>
        import('./layouts/details/compact.desktop').then(
          (m) => m.CompactDesktop,
        ),
    },
  },
  {
    kind: 'checkout',
    name: 'one-page',
    load: {
      phone: () =>
        import('./layouts/checkout/one-page.phone').then((m) => m.OnePagePhone),
      desktop: () =>
        import('./layouts/checkout/one-page.desktop').then(
          (m) => m.OnePageDesktop,
        ),
    },
  },
  {
    kind: 'checkout',
    name: 'steps',
    load: {
      phone: () =>
        import('./layouts/checkout/steps.phone').then((m) => m.StepsPhone),
      desktop: () =>
        import('./layouts/checkout/steps.desktop').then((m) => m.StepsDesktop),
    },
  },
  {
    kind: 'checkout',
    name: 'accordion',
    load: {
      phone: () =>
        import('./layouts/checkout/accordion.phone').then(
          (m) => m.AccordionPhone,
        ),
      desktop: () =>
        import('./layouts/checkout/accordion.desktop').then(
          (m) => m.AccordionDesktop,
        ),
    },
  },
  {
    kind: 'checkout',
    name: 'side-sheet',
    load: {
      phone: () =>
        import('./layouts/checkout/side-sheet.phone').then(
          (m) => m.SideSheetPhone,
        ),
      desktop: () =>
        import('./layouts/checkout/side-sheet.desktop').then(
          (m) => m.SideSheetDesktop,
        ),
    },
  },
  {
    kind: 'checkout',
    name: 'conversation',
    load: {
      phone: () =>
        import('./layouts/checkout/conversation.phone').then(
          (m) => m.ConversationPhone,
        ),
      desktop: () =>
        import('./layouts/checkout/conversation.desktop').then(
          (m) => m.ConversationDesktop,
        ),
    },
  },
  {
    kind: 'workspace',
    name: 'list-and-detail',
    load: {
      phone: () =>
        import('./layouts/workspace/list-and-detail.phone').then(
          (m) => m.ListAndDetailPhone,
        ),
      desktop: () =>
        import('./layouts/workspace/list-and-detail.desktop').then(
          (m) => m.ListAndDetailDesktop,
        ),
    },
  },
  {
    kind: 'workspace',
    name: 'dashboard-grid',
    load: {
      phone: () =>
        import('./layouts/workspace/dashboard-grid.phone').then(
          (m) => m.DashboardGridPhone,
        ),
      desktop: () =>
        import('./layouts/workspace/dashboard-grid.desktop').then(
          (m) => m.DashboardGridDesktop,
        ),
    },
  },
  {
    kind: 'workspace',
    name: 'board',
    load: {
      phone: () =>
        import('./layouts/workspace/board.phone').then((m) => m.BoardPhone),
      desktop: () =>
        import('./layouts/workspace/board.desktop').then((m) => m.BoardDesktop),
    },
  },
  {
    kind: 'workspace',
    name: 'table',
    load: {
      phone: () =>
        import('./layouts/workspace/table.phone').then((m) => m.TablePhone),
      desktop: () =>
        import('./layouts/workspace/table.desktop').then((m) => m.TableDesktop),
    },
  },
  {
    kind: 'workspace',
    name: 'form-with-preview',
    load: {
      phone: () =>
        import('./layouts/workspace/form-with-preview.phone').then(
          (m) => m.FormWithPreviewPhone,
        ),
      desktop: () =>
        import('./layouts/workspace/form-with-preview.desktop').then(
          (m) => m.FormWithPreviewDesktop,
        ),
    },
  },
  {
    kind: 'personal',
    name: 'side-menu',
    load: {
      phone: () =>
        import('./layouts/personal/side-menu.phone').then(
          (m) => m.SideMenuPhone,
        ),
      desktop: () =>
        import('./layouts/personal/side-menu.desktop').then(
          (m) => m.SideMenuDesktop,
        ),
    },
  },
  {
    kind: 'personal',
    name: 'tiles',
    load: {
      phone: () =>
        import('./layouts/personal/tiles.phone').then((m) => m.TilesPhone),
      desktop: () =>
        import('./layouts/personal/tiles.desktop').then((m) => m.TilesDesktop),
    },
  },
  {
    kind: 'personal',
    name: 'tabs',
    load: {
      phone: () =>
        import('./layouts/personal/tabs.phone').then((m) => m.TabsPhone),
      desktop: () =>
        import('./layouts/personal/tabs.desktop').then((m) => m.TabsDesktop),
    },
  },
  {
    kind: 'personal',
    name: 'timeline',
    load: {
      phone: () =>
        import('./layouts/personal/timeline.phone').then(
          (m) => m.TimelinePhone,
        ),
      desktop: () =>
        import('./layouts/personal/timeline.desktop').then(
          (m) => m.TimelineDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'stack',
    load: {
      phone: () =>
        import('./layouts/arrangement/stack.phone').then((m) => m.StackPhone),
      desktop: () =>
        import('./layouts/arrangement/stack.desktop').then(
          (m) => m.StackDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'columns',
    load: {
      phone: () =>
        import('./layouts/arrangement/columns.phone').then(
          (m) => m.ColumnsPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/columns.desktop').then(
          (m) => m.ColumnsDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'sidebar',
    load: {
      phone: () =>
        import('./layouts/arrangement/sidebar.phone').then(
          (m) => m.SidebarPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/sidebar.desktop').then(
          (m) => m.SidebarDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'even-grid',
    load: {
      phone: () =>
        import('./layouts/arrangement/even-grid.phone').then(
          (m) => m.EvenGridPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/even-grid.desktop').then(
          (m) => m.EvenGridDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'masonry',
    load: {
      phone: () =>
        import('./layouts/arrangement/masonry.phone').then(
          (m) => m.MasonryPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/masonry.desktop').then(
          (m) => m.MasonryDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'bento',
    load: {
      phone: () =>
        import('./layouts/arrangement/bento.phone').then((m) => m.BentoPhone),
      desktop: () =>
        import('./layouts/arrangement/bento.desktop').then(
          (m) => m.BentoDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'free-grid',
    load: {
      phone: () =>
        import('./layouts/arrangement/free-grid.phone').then(
          (m) => m.FreeGridPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/free-grid.desktop').then(
          (m) => m.FreeGridDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'swiper',
    load: {
      phone: () =>
        import('./layouts/arrangement/swiper.phone').then((m) => m.SwiperPhone),
      desktop: () =>
        import('./layouts/arrangement/swiper.desktop').then(
          (m) => m.SwiperDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'tabs',
    load: {
      phone: () =>
        import('./layouts/arrangement/tabs.phone').then((m) => m.TabsPhone),
      desktop: () =>
        import('./layouts/arrangement/tabs.desktop').then((m) => m.TabsDesktop),
    },
  },
  {
    kind: 'arrangement',
    name: 'accordion',
    load: {
      phone: () =>
        import('./layouts/arrangement/accordion.phone').then(
          (m) => m.AccordionPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/accordion.desktop').then(
          (m) => m.AccordionDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'steps',
    load: {
      phone: () =>
        import('./layouts/arrangement/steps.phone').then((m) => m.StepsPhone),
      desktop: () =>
        import('./layouts/arrangement/steps.desktop').then(
          (m) => m.StepsDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'overlap',
    load: {
      phone: () =>
        import('./layouts/arrangement/overlap.phone').then(
          (m) => m.OverlapPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/overlap.desktop').then(
          (m) => m.OverlapDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'sticky-pair',
    load: {
      phone: () =>
        import('./layouts/arrangement/sticky-pair.phone').then(
          (m) => m.StickyPairPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/sticky-pair.desktop').then(
          (m) => m.StickyPairDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'scroll-scenes',
    load: {
      phone: () =>
        import('./layouts/arrangement/scroll-scenes.phone').then(
          (m) => m.ScrollScenesPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/scroll-scenes.desktop').then(
          (m) => m.ScrollScenesDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'resizable-panes',
    load: {
      phone: () =>
        import('./layouts/arrangement/resizable-panes.phone').then(
          (m) => m.ResizablePanesPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/resizable-panes.desktop').then(
          (m) => m.ResizablePanesDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'drawer',
    load: {
      phone: () =>
        import('./layouts/arrangement/drawer.phone').then((m) => m.DrawerPhone),
      desktop: () =>
        import('./layouts/arrangement/drawer.desktop').then(
          (m) => m.DrawerDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'pop-up',
    load: {
      phone: () =>
        import('./layouts/arrangement/pop-up.phone').then((m) => m.PopUpPhone),
      desktop: () =>
        import('./layouts/arrangement/pop-up.desktop').then(
          (m) => m.PopUpDesktop,
        ),
    },
  },
  {
    kind: 'arrangement',
    name: 'sticky-bar',
    load: {
      phone: () =>
        import('./layouts/arrangement/sticky-bar.phone').then(
          (m) => m.StickyBarPhone,
        ),
      desktop: () =>
        import('./layouts/arrangement/sticky-bar.desktop').then(
          (m) => m.StickyBarDesktop,
        ),
    },
  },
];
