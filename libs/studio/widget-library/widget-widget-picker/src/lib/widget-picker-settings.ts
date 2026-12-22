import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWidgetPickerOptions } from './widget-picker-options';

/** What the studio asks about “Widget picker”. */
export const widgetPickerSettings = widgetSettings(readWidgetPickerOptions, [
  {
    name: 'shows',
    label: 'What it shows',
    type: 'choice',
    options: toOptions(['every widget', 'widgets on no page yet']),
  },
]);
