import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Every report, in one place. */
@Service()
export class HomeStore extends KindStore<Report, ReportDraft> {
  protected readonly domain = 'reporting/home';
  protected readonly loader = inject(ReportLoader);
  protected readonly repository = inject(ReportRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
