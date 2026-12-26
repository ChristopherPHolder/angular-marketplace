import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuickActionsOptions } from './quick-actions-options';

/** What the studio asks about “Quick actions”. */
export const quickactionsSettings = widgetSettings(readQuickActionsOptions, [
  { name: 'print', label: 'A button to print it', type: 'yes-no' },
]);
