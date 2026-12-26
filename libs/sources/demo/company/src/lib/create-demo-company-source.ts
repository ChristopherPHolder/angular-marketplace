import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Company,
  COMPANY_KIND,
  CompanyDraft,
  companyProblem,
} from '@marketplace/entities/company/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CompanyRecord, makeCompanies } from './make-companies';

/** Companies that live in memory. What people change stays until the server stops. */
export function createDemoCompanySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Company, CompanyDraft> {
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
  const table = demo.tableOf(COMPANY_KIND, makeCompanies, settle);

  return demoSource<Company, CompanyDraft, CompanyRecord>({
    kind: COMPANY_KIND,
    table,
    begin: (draft, id, now) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'prospect',
        number: `K-${300 + number}`,
        since: now,
        ...draft,
        id,
      };
    },
    settle,
    problem: (after) => companyProblem(after),
  });
}
