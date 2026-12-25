import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';

/** Taking things in. */
@Service()
export class IntakeStore extends KindStore<Repair, RepairDraft> {
  protected readonly domain = 'repairs/intake';
  protected readonly loader = inject(RepairLoader);
  protected readonly repository = inject(RepairRepository);
  protected override readonly moves = ['diagnosed', 'cancelled'] as const;
}
