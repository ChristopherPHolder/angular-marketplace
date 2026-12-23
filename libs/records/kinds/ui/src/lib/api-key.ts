import {
  ApiKeyCard,
  ApiKeyHighlight,
  ApiKeyInspector,
  ApiKeyLabel,
  ApiKeyRow,
  ApiKeyWays,
} from '@marketplace/entities/api-key/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws api keys. */
export const apiKeyViews: RecordViews = {
  input: 'apiKey',
  inputs: 'apiKeys',
  ways: ApiKeyWays,
  row: ApiKeyRow,
  card: ApiKeyCard,
  label: ApiKeyLabel,
  inspector: ApiKeyInspector,
  looks: [ApiKeyLabel, ApiKeyHighlight, ApiKeyCard],
};
