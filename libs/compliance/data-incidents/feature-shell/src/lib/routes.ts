import { pagesOf } from '@marketplace/core/kinds/feature';
import { DataIncidentsStore } from '@marketplace/compliance/data-incidents/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** When data went somewhere it should not. */
export const routes = pagesOf(
  {
    domain: 'compliance/data-incidents',
    access: 'permission',
    store: DataIncidentsStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'data-incidents',
      title: 'Data incidents',
      intro: 'Every incident, newest first.',
      always: { priority: 'urgent' },
    },
    {
      page: 'detail',
      name: 'data-incident',
      title: 'Data incident',
    },
    {
      page: 'create',
      name: 'report-a-data-incident',
      title: 'Report a data incident',
      intro: 'Say what happened, even if you are not sure yet.',
      submit: 'Report it',
      done: 'It is reported. Somebody takes it over within an hour.',
    },
  ],
);
