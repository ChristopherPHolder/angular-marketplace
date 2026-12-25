import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDownloadCardOptions } from './download-card-options';

/** What the studio asks about “Download card”. */
export const downloadCardSettings = widgetSettings(readDownloadCardOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'file', label: 'Address of the file', type: 'text' },
  { name: 'kind', label: 'Kind of file', type: 'text' },
  { name: 'size', label: 'How large it is', type: 'text' },
]);
