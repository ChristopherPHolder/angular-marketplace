import { pagesOf } from '@marketplace/core/kinds/feature';
import { SpacesStore } from '@marketplace/facilities/spaces/data-access';
import { ASSET_VIEWS } from '@marketplace/entities/asset/ui';

/** Rooms people can book and use. */
export const routes = pagesOf(
  {
    domain: 'facilities/spaces',
    access: 'permission',
    store: SpacesStore,
    views: ASSET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rooms-and-spaces',
      title: 'Rooms and spaces',
      intro: 'All rooms, with size and state.',
    },
    {
      page: 'detail',
      name: 'space',
      title: 'Space',
    },
    {
      page: 'ask',
      name: 'book-a-room',
      title: 'Book a room',
      intro: 'Find a free room for your meeting.',
      submit: 'Book it',
      done: 'The room is yours.',
      steps: [
        {
          name: 'Room',
          schema: {
            fields: [
              {
                name: 'roomName',
                label: 'Room name',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
              { name: 'from', label: 'From', type: 'time', required: true },
              { name: 'until', label: 'Until', type: 'time', required: true },
              {
                name: 'people',
                label: 'People',
                type: 'number',
                min: 1,
                max: 500,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'space-usage',
      title: 'Space usage',
      intro: 'Which rooms are used and which stand empty.',
      notes: [
        {
          heading: 'Booked but empty',
          text: 'Release rooms nobody enters within a quarter of an hour.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'report-a-space-problem',
      title: 'Report a space problem',
      intro: 'A lamp, a chair or the heating.',
      submit: 'Report it',
      done: 'The facilities team has it.',
      steps: [
        {
          name: 'Problem',
          schema: {
            fields: [
              {
                name: 'whichRoom',
                label: 'Which room?',
                type: 'text',
                required: true,
              },
              {
                name: 'wrong',
                label: 'What is wrong?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
