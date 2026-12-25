import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCompanySwitcherOptions } from './company-switcher-options';

/** What the studio asks about “Company switcher”. */
export const companySwitcherSettings = widgetSettings(
  readCompanySwitcherOptions,
  [{ name: 'title', label: 'Heading', type: 'text' }],
);
