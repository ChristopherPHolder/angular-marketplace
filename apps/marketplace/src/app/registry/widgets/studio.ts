// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'themes/theme-preview': () =>
    import('@marketplace/studio/themes/widget-theme-preview').then(
      (m) => m.ThemePreviewWidget,
    ),
  'layouts/layout-preview': () =>
    import('@marketplace/studio/layouts/widget-layout-preview').then(
      (m) => m.LayoutPreviewWidget,
    ),
  'layouts/screen-size-preview': () =>
    import('@marketplace/studio/layouts/widget-screen-size-preview').then(
      (m) => m.ScreenSizePreviewWidget,
    ),
  'widget-library/widget-picker': () =>
    import('@marketplace/studio/widget-library/widget-widget-picker').then(
      (m) => m.WidgetPickerWidget,
    ),
  'modules/module-status': () =>
    import('@marketplace/studio/modules/widget-module-status').then(
      (m) => m.ModuleStatusWidget,
    ),
};
