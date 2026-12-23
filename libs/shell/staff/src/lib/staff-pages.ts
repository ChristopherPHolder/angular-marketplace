import {
  MarketConfiguration,
  PageConfiguration,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';

const beside = (...widgets: readonly (string | WidgetPlacement)[]) => [
  {
    arrange: 'stack',
    widgets: widgets.map((one) =>
      typeof one === 'string' ? { widget: one } : one,
    ),
  },
];

/** An editor, with what it changes next to it. */
const editor = (widget: string | WidgetPlacement): PageConfiguration => ({
  template: 'workspace/form-with-preview',
  options: { previewAs: 'desktop' },
  slots: { detail: beside(widget) },
});

/** Something small that helps to decide, instead of the whole market. */
const withHelper = (...widgets: readonly string[]): PageConfiguration => ({
  template: 'workspace/form-with-preview',
  slots: { detail: beside(...widgets) },
});

const WHOLE_DRAFT: WidgetPlacement = {
  widget: 'studio/layouts/layout-preview',
  options: { changes: 'the whole draft' },
};

/** How the pages for staff are arranged: with the same layouts and widgets as a market. */
export const STAFF_PAGES: MarketConfiguration['pages'] = {
  'studio/themes/theme-editor': editor('studio/themes/theme-preview'),
  'studio/layouts/layout-editor': editor('studio/layouts/layout-preview'),
  'studio/layouts/choose-a-frame': editor('studio/layouts/layout-preview'),
  'studio/layouts/choose-a-page-template': editor(
    'studio/layouts/layout-preview',
  ),
  'studio/catalog/listing-type': withHelper(
    'studio/catalog/kind-preview',
    'studio/catalog/catalog-gaps',
  ),
  'studio/catalog/listing-page': editor('studio/catalog/listing-page-preview'),
  'studio/catalog/thing': withHelper('studio/catalog/thing-preview'),
  'studio/selling-rules/ways-to-sell': withHelper(
    'studio/selling-rules/kinds-and-ways',
  ),
  'studio/selling-rules/fees-and-limits': withHelper(
    'studio/selling-rules/fee-calculator',
  ),
  'studio/selling-rules/checkout-steps': withHelper(
    'studio/selling-rules/checkout-preview',
  ),
  'studio/navigation/menus': editor(WHOLE_DRAFT),
  'studio/navigation/menu-editor': editor(WHOLE_DRAFT),
  'studio/presets/presets': editor('studio/presets/preset-preview'),
  'studio/interactions/interaction-settings': editor(
    'studio/interactions/interaction-preview',
  ),
};
