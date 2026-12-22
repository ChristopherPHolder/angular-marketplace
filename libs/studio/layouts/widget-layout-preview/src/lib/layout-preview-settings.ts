import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLayoutPreviewOptions } from './layout-preview-options';

/** What the studio asks about “Layout preview”. */
export const layoutPreviewSettings = widgetSettings(readLayoutPreviewOptions, [
  {
    name: 'changes',
    label: 'What it shows',
    type: 'choice',
    options: toOptions(['only layouts', 'the whole draft']),
  },
]);
