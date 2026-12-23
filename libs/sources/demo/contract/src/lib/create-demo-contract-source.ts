import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ContractSource } from '@marketplace/entities/contract/contract';
import {
  Contract,
  ContractDraft,
  canContractBecome,
  contractTitle,
  selectContracts,
  contractProblem,
} from '@marketplace/entities/contract/model';

import { ContractRecord, makeContracts } from './make-contracts';

/** Contracts that live in memory. What people change stays until the server stops. */
export function createDemoContractSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ContractSource {
  const demo = connection.market(market);

  const settle = (item: ContractRecord): Contract => ({
    ...item,
    companyName: demo.nameOf('company', item.companyId),
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Contract>(
    'contract',
    contractTitle,
    (start, chance) => makeContracts(start, chance).map(settle),
  );

  return demoSource<Contract, ContractDraft, ContractRecord>({
    label: 'contract',
    table,
    select: selectContracts,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return { status: 'draft', number: `C-${2000 + number}`, ...draft, id };
    },
    settle,

    canBecome: canContractBecome,
    problem: (after) => contractProblem(after),
  });
}
