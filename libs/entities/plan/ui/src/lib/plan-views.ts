import { KindViews } from '@marketplace/core/kinds/util';
import { Plan, PLAN_KIND } from '@marketplace/entities/plan/model';
import { PlanHighlight } from './plan-highlight/plan-highlight';

/** What only plans have, for the views and pages that all kinds share. */
export const PLAN_VIEWS: KindViews<Plan> = {
  kind: PLAN_KIND,
  highlight: PlanHighlight,
};
