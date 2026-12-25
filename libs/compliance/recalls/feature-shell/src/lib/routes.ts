import { pagesOf } from '@marketplace/core/kinds/feature';
import { RecallsStore } from '@marketplace/compliance/recalls/data-access';
import { RECALL_VIEWS } from '@marketplace/entities/recall/ui';

/** Taking unsafe things back. */
export const routes = pagesOf(
  {
    domain: 'compliance/recalls',
    access: 'permission',
    store: RecallsStore,
    views: RECALL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'recalls',
      title: 'Recalls',
      intro: 'Every recall, and how much came back.',
    },
    {
      page: 'detail',
      name: 'recall',
      title: 'Recall',
    },
    {
      page: 'create',
      name: 'start-a-recall',
      title: 'Start a recall',
      intro: 'Name the item, the danger and the remedy.',
      submit: 'Start the recall',
      done: 'It is a draft. Open it when the notice is ready.',
    },
  ],
);
