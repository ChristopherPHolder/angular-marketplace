import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAccountMenuOptions } from './account-menu-options';

/** What the studio asks about “Account menu”. */
export const accountMenuSettings = widgetSettings(readAccountMenuOptions, [
  {
    name: 'look',
    label: 'Look',
    type: 'choice',
    options: toOptions(['groups', 'row']),
  },
]);
