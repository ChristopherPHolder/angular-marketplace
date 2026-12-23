import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAuditCoverageOptions } from './audit-coverage-options';

/** What the studio asks about “Audit coverage”. */
export const auditcoverageSettings = widgetSettings(readAuditCoverageOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
