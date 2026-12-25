import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FilesStore } from '@marketplace/integrations/files/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Data exchanged as files. */
export const routes = pagesOf(
  {
    domain: 'integrations/files',
    access: 'permission',
    store: FilesStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'file-exchanges',
      title: 'File exchanges',
      intro: 'Files that arrived or left.',
    },
    {
      page: 'detail',
      name: 'file-exchange',
      title: 'File exchange',
    },
    {
      page: 'ask',
      name: 'schedule-a-file-drop',
      title: 'Schedule a file drop',
      intro: 'We fetch or place a file at a fixed time.',
      submit: 'Schedule it',
      done: 'The drop is scheduled.',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'fileNamePattern',
                label: 'File name pattern',
                type: 'text',
                required: true,
              },
              {
                name: 'direction',
                label: 'Direction',
                type: 'choice',
                required: true,
                options: toOptions(['We send', 'We receive']),
              },
            ],
          },
        },
        {
          name: 'Timing',
          schema: {
            fields: [
              {
                name: 'every',
                label: 'Every',
                type: 'choice',
                required: true,
                options: toOptions(['Hour', 'Day', 'Week']),
              },
              { name: 'at', label: 'At', type: 'time' },
              {
                name: 'warnIfMissing',
                label: 'Warn if it is missing',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'file-arrivals',
      title: 'File arrivals',
      intro: 'Whether expected files came, and on time.',
    },
    {
      page: 'ask',
      name: 'upload-a-sample-file',
      title: 'Upload a sample file',
      intro: 'Show us what your file looks like.',
      submit: 'Upload it',
      done: 'We read the sample and suggest a mapping.',
      steps: [
        {
          name: 'Sample',
          schema: {
            fields: [
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
              {
                name: 'format',
                label: 'Format',
                type: 'choice',
                required: true,
                options: toOptions(['CSV', 'XML', 'JSON', 'Spreadsheet']),
              },
              {
                name: 'firstRowHas',
                label: 'First row has column names',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
