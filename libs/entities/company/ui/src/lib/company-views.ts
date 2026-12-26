import { KindViews } from '@marketplace/core/kinds/util';
import { Company, COMPANY_KIND } from '@marketplace/entities/company/model';
import { CompanyHighlight } from './company-highlight/company-highlight';

/** What only companies have, for the views and pages that all kinds share. */
export const COMPANY_VIEWS: KindViews<Company> = {
  kind: COMPANY_KIND,
  highlight: CompanyHighlight,
};
