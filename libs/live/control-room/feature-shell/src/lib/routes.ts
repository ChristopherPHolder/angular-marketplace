import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ControlRoomStore } from '@marketplace/live/control-room/data-access';
import { LIVE_SHOW_VIEWS } from '@marketplace/entities/live-show/ui';

/** Running a show while it is on. */
export const routes = pagesOf(
  {
    domain: 'live/control-room',
    access: 'permission',
    store: ControlRoomStore,
    views: LIVE_SHOW_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'control-room',
      title: 'Control room',
      intro: 'Viewers, chat and what is selling, while you are live.',
    },
    {
      page: 'ask',
      name: 'camera-check',
      title: 'Camera check',
      intro: 'Check the camera and the sound before anybody watches.',
      submit: 'Test it',
      done: 'Picture and sound arrive well. You can go live.',
      about: 'listing',
      steps: [
        {
          name: 'Device',
          schema: {
            fields: [
              {
                name: 'camera',
                label: 'Camera',
                type: 'choice',
                required: true,
                options: toOptions(['Built in', 'External', 'Phone']),
              },
              {
                name: 'microphone',
                label: 'Microphone',
                type: 'choice',
                required: true,
                options: toOptions(['Built in', 'Headset', 'External']),
              },
            ],
          },
        },
        {
          name: 'Room',
          schema: {
            fields: [
              {
                name: 'lightFace',
                label: 'Is the light on your face?',
                type: 'yes-no',
              },
              {
                name: 'quiet',
                label: 'Is it quiet?',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
