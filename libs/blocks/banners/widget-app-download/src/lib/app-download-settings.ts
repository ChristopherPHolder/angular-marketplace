import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAppDownloadOptions } from './app-download-options';

/** What the studio asks about “App download”. */
export const appdownloadSettings = widgetSettings(readAppDownloadOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'apple', label: 'Address of the app for iPhone', type: 'text' },
  { name: 'android', label: 'Address of the app for Android', type: 'text' },
  { name: 'code', label: 'Address in the code to scan', type: 'text' },
]);
