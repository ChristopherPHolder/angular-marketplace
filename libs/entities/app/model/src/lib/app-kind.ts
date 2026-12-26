import { describeKind } from '@marketplace/core/kinds/util';

import type { App } from './app';
import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  APP_STATUSES,
} from './app-options';

/** Everything the shared views, pages, stores and sources know about apps. */
export const APP_KIND = describeKind<App>({
  name: 'app',
  plural: 'apps',
  label: 'App',
  labelMany: 'Apps',
  icon: 'puzzle',
  title: 'name',
  sort: 'name',
  search: ['name', 'summary', 'developerName'],
  statuses: APP_STATUSES,
  way: ['draft', 'review', 'live'],
  look: {
    avatar: 'logo',
    subtitle: 'developerName',
    facts: ['category', 'pricing', 'installs'],
    text: 'summary',
    moment: 'updatedAt',
    highlighted: ['installs', 'rating', 'reviews'],
    usual: 'live',
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'summary', label: 'In one line', kind: 'text' },
    { name: 'description', label: 'What it does', kind: 'long-text' },
    { name: 'logo', label: 'Logo', kind: 'picture', optional: true },
    { name: 'pictures', label: 'Pictures', kind: 'pictures' },
    {
      name: 'category',
      label: 'Category',
      kind: 'choice',
      options: APP_CATEGORY_OPTIONS,
    },
    {
      name: 'developerId',
      label: 'Made by',
      kind: 'reference',
      to: 'user',
      nameField: 'developerName',
      isOwner: true,
    },
    { name: 'permissions', label: 'What it may do', kind: 'list' },
    {
      name: 'pricing',
      label: 'Price',
      kind: 'choice',
      options: APP_PRICING_OPTIONS,
    },
    { name: 'price', label: 'Costs', kind: 'money', optional: true },
    { name: 'website', label: 'Website', kind: 'text', optional: true },
    {
      name: 'privacyAddress',
      label: 'Privacy notice',
      kind: 'text',
      optional: true,
    },
    { name: 'supportEmail', label: 'Help by email', kind: 'text' },
    { name: 'places', label: 'Shows up in', kind: 'list' },
    { name: 'version', label: 'Version', kind: 'number', system: true },
    {
      name: 'versions',
      label: 'Versions',
      kind: 'items',
      system: true,
      fields: [
        { name: 'number', label: 'Version', kind: 'number' },
        { name: 'note', label: 'What is new', kind: 'text' },
        { name: 'permissions', label: 'What it may do', kind: 'list' },
        { name: 'publishedAt', label: 'Published', kind: 'date' },
      ],
    },
    { name: 'installs', label: 'Installed by', kind: 'number', system: true },
    { name: 'rating', label: 'Rating', kind: 'rating', system: true },
    { name: 'reviews', label: 'Reviews', kind: 'number', system: true },
    {
      name: 'reviewNote',
      label: 'What the reviewer says',
      kind: 'long-text',
      optional: true,
      system: true,
    },
    { name: 'updatedAt', label: 'Changed', kind: 'date', system: true },
  ],
});
