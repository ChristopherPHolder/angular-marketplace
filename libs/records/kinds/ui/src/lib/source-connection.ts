import {
  SourceConnectionCard,
  SourceConnectionHighlight,
  SourceConnectionInspector,
  SourceConnectionLabel,
  SourceConnectionRow,
  SourceConnectionWays,
} from '@marketplace/entities/source-connection/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws connected sources. */
export const sourceConnectionViews: RecordViews = {
  input: 'sourceConnection',
  inputs: 'sourceConnections',
  ways: SourceConnectionWays,
  row: SourceConnectionRow,
  card: SourceConnectionCard,
  label: SourceConnectionLabel,
  inspector: SourceConnectionInspector,
  looks: [
    SourceConnectionLabel,
    SourceConnectionHighlight,
    SourceConnectionCard,
  ],
};
