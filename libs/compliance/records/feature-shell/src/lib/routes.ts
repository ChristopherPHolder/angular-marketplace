import { pagesOf } from '@marketplace/core/kinds/feature';
import { RecordsStore } from '@marketplace/compliance/records/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** What has to be kept. */
export const routes = pagesOf(
  {
    domain: 'compliance/records',
    access: 'permission',
    store: RecordsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'records',
      title: 'Records',
      intro: 'Everything kept because the law or we ourselves ask for it.',
      always: { kind: 'record' },
    },
    {
      page: 'detail',
      name: 'record',
      title: 'Record',
    },
    {
      page: 'create',
      name: 'keep-a-record',
      title: 'Keep a record',
      intro: 'Give it a title, a kind and a date to keep it until.',
      submit: 'Keep it',
      done: 'It is kept.',
    },
  ],
);
