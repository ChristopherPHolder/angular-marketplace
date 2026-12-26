import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import { GradingStore } from '@marketplace/repairs/grading/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Selling what was repaired or taken back. */
@Service()
export class ResaleStore extends KindStore<Repair, RepairDraft> {
  protected readonly domain = 'repairs/resale';
  protected readonly loader = inject(RepairLoader);
  protected readonly repository = inject(RepairRepository);
  protected override readonly leavesTracesIn = [inject(GradingStore)];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
