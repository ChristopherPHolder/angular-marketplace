import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import {
  COMPANY_INDUSTRY_OPTIONS,
  COMPANY_STATUSES,
  Company,
  companyTitle,
} from '@marketplace/entities/company/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load companies, and what is worth knowing about each. */
export const companyData = recordData<Company>({
  loader: CompanyLoader,
  repository: CompanyRepository,
  label: 'Company',
  failed: 'We couldn’t load the companies',
  titleOf: companyTitle,
  sort: 'name',
  statuses: COMPANY_STATUSES,
  choices: { status: COMPANY_STATUSES, industry: COMPANY_INDUSTRY_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'industry', label: 'Industry', kind: 'choice' },
    { name: 'since', label: 'With us since', kind: 'date' },
  ],
});
