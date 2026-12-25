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
import { CostCentersStore } from '@marketplace/business/cost-centers/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Asking to buy something. */
@Service()
export class RequisitionsStore extends KindStore<
  Requisition,
  RequisitionDraft
> {
  protected readonly domain = 'business/requisitions';
  protected readonly loader = inject(RequisitionLoader);
  protected readonly repository = inject(RequisitionRepository);
  protected override readonly moves = [
    'approved',
    'rejected',
    'cancelled',
  ] as const;
  protected override readonly hears = ['requisition.approved'];
  protected override readonly leavesTracesIn = [inject(CostCentersStore)];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
