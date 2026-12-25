import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Cover, CoverDraft } from '@marketplace/entities/cover/model';
import {
  CoverLoader,
  CoverRepository,
} from '@marketplace/entities/cover/data-access';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';

/** Policies sold, and what they protect. */
@Service()
export class HomeStore extends KindStore<Cover, CoverDraft> {
  protected readonly domain = 'insurance/home';
  protected readonly loader = inject(CoverLoader);
  protected readonly repository = inject(CoverRepository);
  protected override readonly moves = ['active', 'cancelled'] as const;
  readonly claims = moreOf(ClaimLoader);
  readonly claim = oneOf(ClaimLoader);
}
