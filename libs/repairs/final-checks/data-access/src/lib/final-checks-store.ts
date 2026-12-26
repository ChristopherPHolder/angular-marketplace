import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';

/** The last look before it goes back. */
@Service()
export class FinalChecksStore extends KindStore<Repair, RepairDraft> {
  protected readonly domain = 'repairs/final-checks';
  protected readonly loader = inject(RepairLoader);
  protected readonly repository = inject(RepairRepository);
  protected override readonly moves = ['ready', 'working'] as const;
  protected override readonly leavesTracesIn = [inject(JobsStore)];
}
