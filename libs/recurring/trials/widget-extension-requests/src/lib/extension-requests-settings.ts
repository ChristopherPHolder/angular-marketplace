import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExtensionRequestsOptions } from './extension-requests-options';

/** What the studio asks about “Extension requests”. */
export const extensionrequestsSettings = widgetSettings(
  readExtensionRequestsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
