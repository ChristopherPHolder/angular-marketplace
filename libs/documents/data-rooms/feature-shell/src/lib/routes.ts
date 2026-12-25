import { pagesOf } from '@marketplace/core/kinds/feature';
import { DataRoomsStore } from '@marketplace/documents/data-rooms/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Sharing many papers with a few people, carefully. */
export const routes = pagesOf(
  {
    domain: 'documents/data-rooms',
    access: 'signed-in',
    store: DataRoomsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'own-list',
      name: 'data-rooms',
      title: 'Data rooms',
      intro: 'Closed places for sales, audits and checks.',
      columns: [
        { name: 'room', label: 'Room', type: 'text' },
        { name: 'papers', label: 'Papers', type: 'number' },
        { name: 'people', label: 'People', type: 'number' },
        { name: 'closes', label: 'Closes', type: 'date' },
        { name: 'open', label: 'Open', type: 'yes' },
      ],
    },
    {
      page: 'detail',
      name: 'data-room',
      title: 'Data room',
    },
    {
      page: 'ask',
      name: 'set-up-a-data-room',
      title: 'Set up a data room',
      intro: 'What goes in, who may look, and until when.',
      submit: 'Open the room',
      done: 'The room is open. Only the people you named can get in.',
      about: 'user',
      steps: [
        {
          name: 'Room',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'whatItIs',
                label: 'What it is for',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'People',
          schema: {
            fields: [
              {
                name: 'eMailEach',
                label: 'E-mail of each person, one for each line',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              {
                name: 'closes',
                label: 'Closes on',
                type: 'date',
                required: true,
              },
              { name: 'mayDownload', label: 'May download', type: 'yes-no' },
              {
                name: 'signPromiseSecrecy',
                label: 'Sign a promise of secrecy first',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
