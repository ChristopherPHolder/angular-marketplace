import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Contract,
  CONTRACT_KIND,
  ContractDraft,
  contractProblem,
} from '@marketplace/entities/contract/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ContractRecord, makeContracts } from './make-contracts';

/** Contracts that live in memory. What people change stays until the server stops. */
export function createDemoContractSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Contract, ContractDraft> {
  const demo = connection.market(market);

  const settle = (item: ContractRecord): Contract => ({
    ...item,
    companyName: demo.nameOf('company', item.companyId),
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(CONTRACT_KIND, makeContracts, settle);

  return demoSource<Contract, ContractDraft, ContractRecord>({
    kind: CONTRACT_KIND,
    table,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return { status: 'draft', number: `C-${2000 + number}`, ...draft, id };
    },
    settle,
    problem: (after) => contractProblem(after),
  });
}
