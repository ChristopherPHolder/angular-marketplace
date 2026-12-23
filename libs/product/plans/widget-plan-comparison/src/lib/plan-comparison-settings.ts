import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPlanComparisonOptions } from './plan-comparison-options';

/** What the studio asks about “Plan comparison”. */
export const plancomparisonSettings = widgetSettings(
  readPlanComparisonOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'plans',
      label: 'Offers',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'price', label: 'Price', type: 'number', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
        { name: 'includes', label: 'Includes', type: 'text', required: true },
      ],
    },
  ],
);
