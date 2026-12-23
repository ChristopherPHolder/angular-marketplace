import type { Picture } from '@marketplace/core/media/util';
import type { CompanyIndustry, CompanyStatus } from './company-options';

/** One company, whichever source it comes from. */
export interface Company {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CompanyStatus;
  readonly name: string;
  readonly number: string;
  readonly taxNumber?: string;
  readonly logo?: Picture;
  readonly industry: CompanyIndustry;
  readonly contactId: string;
  readonly contactName: string;
  readonly managerId?: string;
  readonly managerName?: string;
  readonly memberIds: readonly string[];
  readonly addressId?: string;
  readonly addressName?: string;
  readonly city: string;
  readonly note?: string;
  readonly since: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CompanyDraft = Omit<
  Company,
  | 'id'
  | 'number'
  | 'contactName'
  | 'managerName'
  | 'addressName'
  | 'since'
  | 'status'
> & {
  /** Without it, a new one starts as `prospect`. */
  readonly status?: CompanyStatus;
};
