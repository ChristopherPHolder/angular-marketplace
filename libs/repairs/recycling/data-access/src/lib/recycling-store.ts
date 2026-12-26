import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import { GradingStore } from '@marketplace/repairs/grading/data-access';

/** What can’t be repaired. */
@Service()
export class RecyclingStore extends KindStore<Repair, RepairDraft> {
  protected readonly domain = 'repairs/recycling';
  protected readonly loader = inject(RepairLoader);
  protected readonly repository = inject(RepairRepository);
  protected override readonly leavesTracesIn = [inject(GradingStore)];
}
