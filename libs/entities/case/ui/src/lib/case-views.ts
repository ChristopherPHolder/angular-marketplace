import { KindViews } from '@marketplace/core/kinds/util';
import { Case, CASE_KIND } from '@marketplace/entities/case/model';
import { CaseHighlight } from './case-highlight/case-highlight';

/** What only cases have, for the views and pages that all kinds share. */
export const CASE_VIEWS: KindViews<Case> = {
  kind: CASE_KIND,
  highlight: CaseHighlight,
};
