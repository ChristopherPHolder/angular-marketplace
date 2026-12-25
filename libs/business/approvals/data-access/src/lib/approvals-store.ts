import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Requisition,
  RequisitionDraft,
} from '@marketplace/entities/requisition/model';
import {
  RequisitionLoader,
  RequisitionRepository,
} from '@marketplace/entities/requisition/data-access';
import { RequisitionsStore } from '@marketplace/business/requisitions/data-access';
import { BudgetLoader } from '@marketplace/entities/budget/data-access';

/** Saying yes or no to purchases. */
@Service()
export class ApprovalsStore extends KindStore<Requisition, RequisitionDraft> {
  protected readonly domain = 'business/approvals';
  protected readonly loader = inject(RequisitionLoader);
  protected readonly repository = inject(RequisitionRepository);
  protected override readonly moves = ['approved', 'rejected'] as const;
  protected override readonly leavesTracesIn = [inject(RequisitionsStore)];
  readonly budgets = moreOf(BudgetLoader);
  readonly budget = oneOf(BudgetLoader);
}
