import {
  ApiKeyLoader,
  ApiKeyRepository,
} from '@marketplace/entities/api-key/data-access';
import {
  API_KEY_MODE_OPTIONS,
  API_KEY_STATUSES,
  ApiKey,
  apiKeyTitle,
} from '@marketplace/entities/api-key/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load api keys, and what is worth knowing about each. */
export const apiKeyData = recordData<ApiKey>({
  loader: ApiKeyLoader,
  repository: ApiKeyRepository,
  label: 'API key',
  failed: 'We couldn’t load the api keys',
  titleOf: apiKeyTitle,
  sort: '-createdAt',
  statuses: API_KEY_STATUSES,
  choices: { status: API_KEY_STATUSES, mode: API_KEY_MODE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'mode', label: 'For', kind: 'choice' },
    { name: 'createdAt', label: 'Made', kind: 'date' },
  ],
});
