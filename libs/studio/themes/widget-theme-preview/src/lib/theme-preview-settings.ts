import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readThemePreviewOptions } from './theme-preview-options';

/** What the studio asks about “Theme preview”. */
export const themePreviewSettings = widgetSettings(readThemePreviewOptions, [
  {
    name: 'changes',
    label: 'What it shows',
    type: 'choice',
    options: toOptions(['only the theme', 'the whole draft']),
  },
]);
