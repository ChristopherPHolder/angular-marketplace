import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'home/time-saved': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'workflow',
      title: 'Time saved',
      empty: 'No workflow is on yet',
      as: 'grid',
      sort: '-minutesSaved',
      filters: [{ name: 'status', value: 'on' }],
      whenEmpty: 'say',
    },
  },
  'approvals/my-approvals': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'task',
      title: 'To approve',
      empty: 'Nothing waits for you',
      as: 'grid',
      filters: [{ name: 'status', value: 'open' }],
      whenEmpty: 'say',
    },
  },
  'schedules/next-runs': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'workflow',
      title: 'Running workflows',
      empty: 'No workflow is on',
      as: 'grid',
      filters: [{ name: 'status', value: 'on' }],
      whenEmpty: 'say',
    },
  },
  'connectors/connector-health': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'source-connection',
      title: 'Connectors',
      empty: 'Nothing is connected',
      as: 'grid',
      link: 'automation/connectors/connector',
      whenEmpty: 'say',
    },
  },
};
