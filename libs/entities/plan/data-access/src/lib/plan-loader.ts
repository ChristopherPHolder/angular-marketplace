import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Plan } from '@marketplace/entities/plan/model';
import { PlanRepository } from './plan-repository';

/** Loads plans for a page, and follows what is asked for. */
@Service()
export class PlanLoader extends KindLoader<Plan> {
  protected readonly repository = inject(PlanRepository);
}
