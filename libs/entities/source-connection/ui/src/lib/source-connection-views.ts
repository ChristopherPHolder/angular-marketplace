import { KindViews } from '@marketplace/core/kinds/util';
import {
  SourceConnection,
  SOURCE_CONNECTION_KIND,
} from '@marketplace/entities/source-connection/model';
import { SourceConnectionHighlight } from './source-connection-highlight/source-connection-highlight';

/** What only connected sources have, for the views and pages that all kinds share. */
export const SOURCE_CONNECTION_VIEWS: KindViews<SourceConnection> = {
  kind: SOURCE_CONNECTION_KIND,
  highlight: SourceConnectionHighlight,
};
