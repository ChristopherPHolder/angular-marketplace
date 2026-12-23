import { widgetSettings } from '@marketplace/core/widgets/util';
import { CARRIAGE_SERVICES } from '@marketplace/services/transport/util';
import { readTransportEstimateOptions } from './transport-estimate-options';

/** What the studio asks about “Transport estimate”. */
export const transportEstimateSettings = widgetSettings(
  readTransportEstimateOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'service',
      label: 'How soon?',
      type: 'choice',
      options: CARRIAGE_SERVICES.map(({ id, name }) => ({
        value: id,
        label: name,
      })),
    },
  ],
);
