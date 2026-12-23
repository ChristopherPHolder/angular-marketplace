import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRollbackReadyOptions } from './rollback-ready-options';

/** What the studio asks about “Rollback ready”. */
export const rollbackreadySettings = widgetSettings(readRollbackReadyOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What is on the list',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
