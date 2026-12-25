import { pagesOf } from '@marketplace/core/kinds/feature';
import { DemandStore } from '@marketplace/planning/demand/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** What we expect to sell. */
export const routes = pagesOf(
  {
    domain: 'planning/demand',
    access: 'permission',
    store: DemandStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'demand-forecasts',
      title: 'Demand forecasts',
      intro: 'Forecasts by item and period.',
    },
    {
      page: 'detail',
      name: 'item-forecast',
      title: 'Item forecast',
    },
    {
      page: 'ask',
      name: 'override-a-forecast',
      title: 'Override a forecast',
      intro: 'Correct a forecast when you know something the numbers do not.',
      submit: 'Override',
      done: 'Your figure replaces the calculated one.',
      steps: [
        {
          name: 'Override',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'weekOverride',
                label: 'Week of the override',
                type: 'date',
                required: true,
              },
              {
                name: 'expectedUnits',
                label: 'Expected units',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              { name: 'why', label: 'Why?', type: 'long-text', required: true },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'forecast-accuracy',
      title: 'Forecast accuracy',
      intro: 'How close we were.',
      notes: [
        {
          heading: 'Bias matters',
          text: 'Always too high costs stock. Always too low costs sales. Watch the direction.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'add-an-event-effect',
      title: 'Add an event effect',
      intro: 'Holidays, campaigns and fairs move demand.',
      submit: 'Add the effect',
      done: 'The event is part of the forecast.',
      steps: [
        {
          name: 'Event',
          schema: {
            fields: [
              {
                name: 'eventName',
                label: 'Event name',
                type: 'text',
                required: true,
              },
              { name: 'starts', label: 'Starts', type: 'date', required: true },
              { name: 'ends', label: 'Ends', type: 'date', required: true },
              {
                name: 'liftPercent',
                label: 'Lift in percent',
                type: 'number',
                required: true,
                min: -90,
                max: 500,
              },
            ],
          },
        },
      ],
    },
  ],
);
