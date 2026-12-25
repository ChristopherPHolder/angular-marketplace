import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { RoleLoader } from '@marketplace/entities/role/data-access';

/** Checking now and then who still needs what. */
@Service()
export class AccessReviewsStore extends KindStore<Report, ReportDraft> {
  protected readonly domain = 'identity/access-reviews';
  protected readonly loader = inject(ReportLoader);
  protected readonly repository = inject(ReportRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly roles = moreOf(RoleLoader);
  readonly role = oneOf(RoleLoader);
}
