import {
  ContractCard,
  ContractHighlight,
  ContractInspector,
  ContractLabel,
  ContractRow,
  ContractTile,
  ContractWays,
} from '@marketplace/entities/contract/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws contracts. */
export const contractViews: RecordViews = {
  input: 'contract',
  inputs: 'contracts',
  ways: ContractWays,
  row: ContractRow,
  card: ContractCard,
  label: ContractLabel,
  inspector: ContractInspector,
  looks: [ContractLabel, ContractHighlight, ContractCard, ContractTile],
};
