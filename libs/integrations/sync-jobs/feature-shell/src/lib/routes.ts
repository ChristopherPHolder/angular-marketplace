import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SyncJobsStore } from '@marketplace/integrations/sync-jobs/data-access';
import { SYNC_RUN_VIEWS } from '@marketplace/entities/sync-run/ui';

/** Runs that carry data back and forth. */
export const routes = pagesOf(
  {
    domain: 'integrations/sync-jobs',
    access: 'permission',
    store: SyncJobsStore,
    views: SYNC_RUN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sync-runs',
      title: 'Sync runs',
      intro: 'What ran, what runs and what failed.',
    },
    {
      page: 'detail',
      name: 'sync-run',
      title: 'Sync run',
    },
    {
      page: 'ask',
      name: 'schedule-a-sync',
      title: 'Schedule a sync',
      intro: 'Choose what moves and how often.',
      submit: 'Schedule it',
      done: 'The sync is scheduled.',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'connectionName',
                label: 'Connection name',
                type: 'text',
                required: true,
              },
              {
                name: 'data',
                label: 'Data',
                type: 'choice',
                required: true,
                options: toOptions(['Orders', 'Stock', 'Prices', 'Everything']),
              },
            ],
          },
        },
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'often',
                label: 'How often',
                type: 'choice',
                required: true,
                options: toOptions(['Every 15 minutes', 'Hourly', 'Nightly']),
              },
              { name: 'firstRun', label: 'First run on', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'throughput',
      title: 'Throughput',
      intro: 'Records per hour, and where it slows.',
    },
    {
      page: 'ask',
      name: 'replay-a-run',
      title: 'Replay a run',
      intro: 'After a fix, send the same data once more.',
      submit: 'Replay it',
      done: 'The run is queued again.',
      steps: [
        {
          name: 'Run',
          schema: {
            fields: [
              {
                name: 'runNumber',
                label: 'Run number',
                type: 'text',
                required: true,
              },
              {
                name: 'whichRecords',
                label: 'Which records',
                type: 'choice',
                required: true,
                options: toOptions(['All', 'Only the failed ones']),
              },
            ],
          },
        },
        {
          name: 'Safety',
          schema: {
            fields: [
              {
                name: 'whyReplay',
                label: 'Why replay',
                type: 'long-text',
                required: true,
              },
              {
                name: 'overwriteNewerData',
                label: 'Overwrite newer data',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
