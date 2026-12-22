import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readInstallmentPickerOptions } from './installment-picker-options';

/** What the studio asks about “Installment picker”. */
export const installmentpickerSettings = widgetSettings(
  readInstallmentPickerOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
