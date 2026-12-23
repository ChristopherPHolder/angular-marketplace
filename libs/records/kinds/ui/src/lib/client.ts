import {
  ClientCard,
  ClientHighlight,
  ClientInspector,
  ClientLabel,
  ClientWays,
} from '@marketplace/entities/client/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws clients. */
export const clientViews: RecordViews = {
  input: 'client',
  inputs: 'clients',
  ways: ClientWays,
  row: ClientCard,
  card: ClientCard,
  label: ClientLabel,
  inspector: ClientInspector,
  looks: [ClientLabel, ClientHighlight, ClientCard],
};
