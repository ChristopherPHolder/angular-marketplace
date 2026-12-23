import {
  ApiRequestCard,
  ApiRequestHighlight,
  ApiRequestInspector,
  ApiRequestLabel,
  ApiRequestRow,
  ApiRequestWays,
} from '@marketplace/entities/api-request/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws requests. */
export const apiRequestViews: RecordViews = {
  input: 'apiRequest',
  inputs: 'apiRequests',
  ways: ApiRequestWays,
  row: ApiRequestRow,
  card: ApiRequestCard,
  inspector: ApiRequestInspector,
  looks: [ApiRequestLabel, ApiRequestHighlight, ApiRequestCard],
};
