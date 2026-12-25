import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Consignment,
  ConsignmentDraft,
} from '@marketplace/entities/consignment/model';
import {
  ConsignmentLoader,
  ConsignmentRepository,
} from '@marketplace/entities/consignment/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Things people bring to be sold. */
@Service()
export class ConsignmentsStore extends KindStore<
  Consignment,
  ConsignmentDraft
> {
  protected readonly domain = 'saleroom/consignments';
  protected readonly loader = inject(ConsignmentLoader);
  protected readonly repository = inject(ConsignmentRepository);
  protected override readonly moves = [
    'accepted',
    'declined',
    'listed',
    'returned',
  ] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
