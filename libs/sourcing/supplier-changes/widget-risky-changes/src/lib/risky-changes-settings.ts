import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRiskyChangesOptions } from './risky-changes-options';

/** What the studio asks about “Risky changes”. */
export const riskychangesSettings = widgetSettings(readRiskyChangesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says', type: 'text' },
  { name: 'link', label: 'Text of the link', type: 'text' },
  { name: 'path', label: 'Where it leads', type: 'text' },
  { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
]);
