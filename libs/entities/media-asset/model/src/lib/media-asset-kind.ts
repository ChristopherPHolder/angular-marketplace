import { describeKind } from '@marketplace/core/kinds/util';

import type { MediaAsset } from './media-asset';
import {
  MEDIA_ASSET_KIND_OPTIONS,
  MEDIA_ASSET_STATUSES,
} from './media-asset-options';

/** Everything the shared views, pages, stores and sources know about files. */
export const MEDIA_ASSET_KIND = describeKind<MediaAsset>({
  name: 'media-asset',
  plural: 'media-assets',
  label: 'File',
  labelMany: 'Files',
  icon: 'image',
  title: 'name',
  sort: '-uploadedAt',
  search: ['name', 'alt', 'folder', 'tags'],
  statuses: MEDIA_ASSET_STATUSES,
  look: {
    image: 'picture',
    subtitle: 'folder',
    facts: ['kind', 'bytes', 'uploadedAt'],
    text: 'alt',
    moment: 'uploadedAt',
    highlighted: ['tags', 'seconds'],
    isLarge: true,
  },
  fields: [
    { name: 'name', label: 'File name', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: MEDIA_ASSET_KIND_OPTIONS,
    },
    { name: 'picture', label: 'Preview', kind: 'picture', optional: true },
    {
      name: 'original',
      label: 'As it was before',
      kind: 'picture',
      optional: true,
    },
    { name: 'address', label: 'Address', kind: 'text', system: true },
    { name: 'alt', label: 'Description', kind: 'text', optional: true },
    { name: 'credit', label: 'Made by', kind: 'text', optional: true },
    { name: 'folder', label: 'Folder', kind: 'text' },
    { name: 'tags', label: 'Tags', kind: 'list' },
    {
      name: 'bytes',
      label: 'Size',
      kind: 'number',
      unit: 'byte',
      isInternal: true,
    },
    {
      name: 'seconds',
      label: 'Length',
      kind: 'number',
      optional: true,
      system: true,
      unit: 'second',
    },
    {
      name: 'clipStart',
      label: 'Starts at',
      kind: 'number',
      optional: true,
      unit: 'second',
    },
    {
      name: 'clipEnd',
      label: 'Stops at',
      kind: 'number',
      optional: true,
      unit: 'second',
    },
    {
      name: 'ownerId',
      label: 'Uploaded by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isInternal: true,
      isOwner: true,
    },
    { name: 'uploadedAt', label: 'Uploaded', kind: 'date', system: true },
  ],
});
