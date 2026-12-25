import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import { IntakeStore } from '@marketplace/repairs/intake/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Saying how good a used thing is. */
@Service()
export class GradingStore extends KindStore<Repair, RepairDraft> {
  protected readonly domain = 'repairs/grading';
  protected readonly loader = inject(RepairLoader);
  protected readonly repository = inject(RepairRepository);
  protected override readonly leavesTracesIn = [inject(IntakeStore)];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
