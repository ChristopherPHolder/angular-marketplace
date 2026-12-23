import {
  CompanyCard,
  CompanyHighlight,
  CompanyInspector,
  CompanyLabel,
  CompanyRow,
  CompanyTile,
  CompanyWays,
} from '@marketplace/entities/company/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws companies. */
export const companyViews: RecordViews = {
  input: 'company',
  inputs: 'companies',
  ways: CompanyWays,
  row: CompanyRow,
  card: CompanyCard,
  label: CompanyLabel,
  inspector: CompanyInspector,
  looks: [CompanyLabel, CompanyHighlight, CompanyCard, CompanyTile],
};
