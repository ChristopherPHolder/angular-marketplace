import { KindViews } from '@marketplace/core/kinds/util';
import {
  ApiRequest,
  API_REQUEST_KIND,
} from '@marketplace/entities/api-request/model';
import { ApiRequestHighlight } from './api-request-highlight/api-request-highlight';

/** What only requests have, for the views and pages that all kinds share. */
export const API_REQUEST_VIEWS: KindViews<ApiRequest> = {
  kind: API_REQUEST_KIND,
  highlight: ApiRequestHighlight,
};
