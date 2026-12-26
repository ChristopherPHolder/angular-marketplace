import { KindViews } from '@marketplace/core/kinds/util';
import { ApiKey, API_KEY_KIND } from '@marketplace/entities/api-key/model';
import { ApiKeyHighlight } from './api-key-highlight/api-key-highlight';

/** What only api keys have, for the views and pages that all kinds share. */
export const API_KEY_VIEWS: KindViews<ApiKey> = {
  kind: API_KEY_KIND,
  highlight: ApiKeyHighlight,
};
