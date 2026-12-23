import type { Company } from './company';
import { COMPANY_INDUSTRY_OPTIONS, COMPANY_STATUSES } from './company-options';
import { listOf, moment, object, oneOf, picture, text } from './readers';

const read = object<Company>(
  {
    id: text,
    status: oneOf(COMPANY_STATUSES),
    name: text,
    number: text,
    industry: oneOf(COMPANY_INDUSTRY_OPTIONS),
    contactId: text,
    contactName: text,
    memberIds: listOf(text),
    city: text,
    since: moment,
  },
  {
    taxNumber: text,
    logo: picture,
    managerId: text,
    managerName: text,
    addressId: text,
    addressName: text,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCompany(value: unknown): Company | undefined {
  return read(value);
}
