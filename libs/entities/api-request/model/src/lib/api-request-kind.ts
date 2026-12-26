import { describeKind } from '@marketplace/core/kinds/util';

import type { ApiRequest } from './api-request';
import { API_REQUEST_METHOD_OPTIONS } from './api-request-options';

/** Everything the shared views, pages, stores and sources know about requests. */
export const API_REQUEST_KIND = describeKind<ApiRequest>({
  name: 'api-request',
  plural: 'api-requests',
  label: 'Request',
  labelMany: 'Requests',
  icon: 'terminal',
  title: 'path',
  sort: '-at',
  search: ['path', 'keyName', 'problem'],
  look: {
    subtitle: 'keyName',
    facts: ['statusCode', 'milliseconds', 'at'],
    text: 'problem',
    moment: 'at',
    highlighted: ['statusCode', 'milliseconds'],
  },
  fields: [
    {
      name: 'method',
      label: 'Method',
      kind: 'choice',
      options: API_REQUEST_METHOD_OPTIONS,
    },
    { name: 'path', label: 'Path', kind: 'text' },
    {
      name: 'keyId',
      label: 'Key',
      kind: 'reference',
      to: 'api-key',
      nameField: 'keyName',
    },
    {
      name: 'ownerId',
      label: 'Belongs to',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'statusCode', label: 'Answer', kind: 'number' },
    {
      name: 'milliseconds',
      label: 'Took',
      kind: 'number',
      unit: 'millisecond',
    },
    {
      name: 'question',
      label: 'What was asked',
      kind: 'record',
      optional: true,
    },
    { name: 'answer', label: 'What we said', kind: 'record', optional: true },
    { name: 'problem', label: 'What went wrong', kind: 'text', optional: true },
    { name: 'at', label: 'When', kind: 'date' },
  ],
});
