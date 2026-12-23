import { FormStep } from '@marketplace/core/forms/util';
import { MEDIA_ASSET_KIND_OPTIONS } from '@marketplace/entities/media-asset/model';

/** What “Upload product images” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'name', label: 'File name', type: 'text', required: true },
        { name: 'alt', label: 'Description', type: 'text' },
        { name: 'credit', label: 'Made by', type: 'text' },
        { name: 'folder', label: 'Folder', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...MEDIA_ASSET_KIND_OPTIONS],
        },
        { name: 'tags', label: 'Tags', type: 'text' },
        {
          name: 'bytes',
          label: 'Size',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'clipStart', label: 'Starts at', type: 'number', min: 0 },
        { name: 'clipEnd', label: 'Stops at', type: 'number', min: 0 },
      ],
    },
  },
];
