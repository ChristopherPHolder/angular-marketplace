import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { AssetLoader } from '@marketplace/entities/asset/data-access';

/** Service before things break. */
@Service()
export class PreventiveStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'facilities/preventive';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  protected override readonly moves = ['offered', 'retired'] as const;
  readonly assets = moreOf(AssetLoader);
  readonly asset = oneOf(AssetLoader);
}
