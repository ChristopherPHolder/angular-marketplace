import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';

/** Repairs from start to end. */
@Service()
export class JobsStore extends KindStore<Repair, RepairDraft> {
  protected readonly domain = 'repairs/jobs';
  protected readonly loader = inject(RepairLoader);
  protected readonly repository = inject(RepairRepository);
  protected override readonly moves = [
    'diagnosed',
    'working',
    'ready',
    'returned',
    'cancelled',
  ] as const;
}
