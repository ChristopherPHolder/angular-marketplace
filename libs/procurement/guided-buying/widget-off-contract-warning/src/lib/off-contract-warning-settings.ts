import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOffContractWarningOptions } from './off-contract-warning-options';

/** What the studio asks about “Off contract warning”. */
export const offcontractwarningSettings = widgetSettings(
  readOffContractWarningOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
