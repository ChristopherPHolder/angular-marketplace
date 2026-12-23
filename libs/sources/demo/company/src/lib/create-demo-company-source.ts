import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CompanySource } from '@marketplace/entities/company/contract';
import {
  Company,
  CompanyDraft,
  canCompanyBecome,
  companyTitle,
  selectCompanies,
  companyProblem,
} from '@marketplace/entities/company/model';

import { CompanyRecord, makeCompanies } from './make-companies';

/** Companies that live in memory. What people change stays until the server stops. */
export function createDemoCompanySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CompanySource {
  const demo = connection.market(market);

  const settle = (item: CompanyRecord): Company => ({
    ...item,
    contactName: demo.nameOf('user', item.contactId),
    managerName: item.managerId
      ? demo.nameOf('user', item.managerId)
      : undefined,
    addressName: item.addressId
      ? demo.nameOf('address', item.addressId)
      : undefined,
  });
  const table = demo.table<Company>('company', companyTitle, (start, chance) =>
    makeCompanies(start, chance).map(settle),
  );

  return demoSource<Company, CompanyDraft, CompanyRecord>({
    label: 'company',
    table,
    select: selectCompanies,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'prospect',
        number: `K-${300 + number}`,
        since: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,

    canBecome: canCompanyBecome,
    problem: (after) => companyProblem(after),
  });
}
