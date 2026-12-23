import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import {
  PLAN_PERIOD_OPTIONS,
  PLAN_STATUSES,
  Plan,
  planTitle,
} from '@marketplace/entities/plan/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load plans, and what is worth knowing about each. */
export const planData = recordData<Plan>({
  loader: PlanLoader,
  repository: PlanRepository,
  label: 'Plan',
  failed: 'We couldn’t load the plans',
  titleOf: planTitle,
  sort: 'name',
  statuses: PLAN_STATUSES,
  choices: { status: PLAN_STATUSES, period: PLAN_PERIOD_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'period', label: 'Paid', kind: 'choice' },
  ],
});
