import { KindViews } from '@marketplace/core/kinds/util';
import { Contract, CONTRACT_KIND } from '@marketplace/entities/contract/model';
import { ContractHighlight } from './contract-highlight/contract-highlight';

/** What only contracts have, for the views and pages that all kinds share. */
export const CONTRACT_VIEWS: KindViews<Contract> = {
  kind: CONTRACT_KIND,
  highlight: ContractHighlight,
};
