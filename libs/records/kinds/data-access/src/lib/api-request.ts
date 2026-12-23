import {
  ApiRequestLoader,
  ApiRequestRepository,
} from '@marketplace/entities/api-request/data-access';
import {
  API_REQUEST_METHOD_OPTIONS,
  ApiRequest,
  apiRequestTitle,
} from '@marketplace/entities/api-request/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load requests, and what is worth knowing about each. */
export const apiRequestData = recordData<ApiRequest>({
  loader: ApiRequestLoader,
  repository: ApiRequestRepository,
  label: 'Request',
  failed: 'We couldn’t load the requests',
  titleOf: apiRequestTitle,
  sort: '-at',
  choices: { method: API_REQUEST_METHOD_OPTIONS },
  columns: [
    { name: 'method', label: 'Method', kind: 'choice' },
    { name: 'statusCode', label: 'Answer', kind: 'number' },
    { name: 'problem', label: 'What went wrong', kind: 'text' },
  ],
});
